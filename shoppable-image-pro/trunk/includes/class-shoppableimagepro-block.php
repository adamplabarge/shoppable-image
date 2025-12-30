<?php
/**
 * Shoppable Image Block Class
 *
 * This class handles the registration, rendering, and management of shoppable image blocks in WordPress.
 *
 * @package ShoppableImageBlock
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Block Class
 *
 * This class handles the registration, rendering, and management of shoppable image blocks in WordPress.
 *
 * @package ShoppableImageBlock
 * @since 1.0.0
 */
class ShoppableImagePro_Block {

	/**
	 * The post type for shoppable images.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	private $post_type = 'shoppable_image';

	/**
	 * Constructor for the Shoppable Image Block class.
	 *
	 * Initializes the block types, enqueues styles and scripts, and conditionally deregisters the block.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		add_action( 'init', array( $this, 'block_init' ) );
		add_action( 'enqueue_block_assets', array( $this, 'block_assets' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_thickbox' ) );
		add_filter( 'init', array( $this, 'conditionally_deregister_block' ), 25, 2 );
		add_action( 'wp_print_scripts', array( $this, 'reposition_scripts' ), 1 );
	}

	/**
	 * Reposition the scripts for the shoppable image editor block.
	 * This is used to ensure the script is loaded correctly in the editor.
	 *
	 * @since 1.0.0
	 */
	public function reposition_scripts() {
		wp_dequeue_script( 'wpplugz-editor-block-script' );

		$js = 'build/editor-block/script.js';

		wp_enqueue_script(
			'wpplugz-editor-block-script',
			plugins_url( $js, __FILE__ ),
			array( 'jQuery' ),
			filemtime( WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . $js ),
			true
		);
	}

	/**
	 * Enqueue Thickbox scripts and styles.
	 * 
	 * @since 1.0.0
	 */
	public function enqueue_thickbox() {
		if ( is_admin() ) {
			return;
		}
		if ( function_exists( 'add_thickbox' ) ) {
			add_thickbox();
		}
	}

	/**
	 * Initialize the block types for the shoppable image selector and editor blocks.
	 * This is used to register the blocks with WordPress.
	 *
	 * @since 1.0.0
	 */
	public function block_init() {
		register_block_type(
			WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/build/selector-block',
			array(
				'render_callback' => array( $this, 'render_callback_dynamic' ),
			)
		);

		register_block_type(
			WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/build/editor-block',
			array(
				'render_callback' => array( $this, 'render_callback_dynamic' ),
			)
		);
	}

	/**
	 * Enqueue the block styles for the shoppable image selector block.
	 * This is used to load the styles for the block in both the editor and frontend.
	 *
	 * @since 1.0.0
	 */
	public function block_assets() {
		$file_path = WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . 'build/selector-block/style-index.css';

		if ( file_exists( $file_path ) ) {
			wp_enqueue_style(
				'wpplugz-selector-block-style',
				WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . 'build/selector-block/style-index.css',
				array(),
				filemtime( $file_path )
			);
		}
	}

	/**
	 * Conditionally deregister the block based on the post type.
	 * This is used to prevent the block from being registered in the editor for non-shoppable image posts.
	 *
	 * @since 1.0.0
	 */
	public function conditionally_deregister_block() {
		// Ensure we are in the admin area.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( is_admin() && isset( $_GET['post'] ) ) {
			// Sanitize and validate the post ID.
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$post_id = absint( $_GET['post'] );

			// Ensure the post exists and is valid.
			if ( $post_id && get_post_status( $post_id ) ) {
				$post_type = get_post_type( $post_id );

				// Only deregister the block if it's not a 'shoppable_image' post.
				if ( 'shoppable_image' !== $post_type ) {
					// Deregister the block from the block editor.
					unregister_block_type( 'wpplugz/editor-block' );
				}
			}
		}
	}

	/**
	 * Check if the current post is a shoppable image post.
	 * If an ID is provided, check that post type; otherwise, check the current post.
	 *
	 * @param int|bool $id The post ID to check, or false to check the current post.
	 * @return bool True if it is a shoppable image post, false otherwise.
	 */
	private function get_is_shoppable_image_post( $id = false ) {
		$post_type = $id ? get_post_type( $id ) : get_post_type( get_the_ID() );

		return $post_type === $this->post_type;
	}

	/**
	 * Get the shoppable image post ID from the block attributes.
	 * If the block does not have a shoppable image post ID, use the current post ID if it is a shoppable image post.
	 *
	 * @param array $block_attributes The attributes of the block.
	 * @return int The shoppable image post ID.
	 */
	private function get_shoppable_image_post_id( $block_attributes ) {
		$attributes = (object) $block_attributes;

		$alternative_id = $this->get_is_shoppable_image_post() ? get_the_ID() : 0;

		$id = (int) property_exists( $attributes, 'shoppable_image_post_id' )
			? $attributes->shoppable_image_post_id
			: $alternative_id;

		return $id;
	}

	/**
	 * Get the attributes from the first block in the array.
	 *
	 * @param array $blocks The blocks to get attributes from.
	 * @return array The attributes of the first block, or an empty array if no blocks are found.
	 */
	private function get_the_block_attributes( $blocks ) {
		// There has to be a better way to do all this type safety checking!
		$block = (array) array_key_exists( 0, $blocks ) ? ( null === $blocks[0] ? array() : $blocks[0] ) : array();

		// Get the attributes from the block.
		$block_attributes = (array) array_key_exists( 'attrs', $block ) ? $block['attrs'] : array();

		return $block_attributes;
	}

	/**
	 * Public method to get block attributes for shortcode usage.
	 *
	 * @param array $blocks The blocks to get attributes from.
	 * @return array The attributes of the first block, or an empty array if no blocks are found.
	 */
	public function get_the_block_attributes_public( $blocks ) {
		return $this->get_the_block_attributes( $blocks );
	}

	/**
	 * Recursively find blocks of a specific type in the block tree.
	 *
	 * @param array  $blocks The blocks to search through.
	 * @param string $target The block type to find (default: 'wpplugz/editor-block').
	 * @return array An array of matching blocks.
	 */
	private function find_blocks( $blocks, $target = 'wpplugz/editor-block' ) {
		$matches = array();

		foreach ( $blocks as $block ) {
			if ( $block['blockName'] === $target ) {
				$matches[] = $block;
			}

			if ( count( $block['innerBlocks'] ) ) {
				$matches = array_merge(
					$matches,
					$this->find_blocks( $block['innerBlocks'], $target )
				);
			}
		}

		return $matches;
	}

	/**
	 * Get the blocks from the shoppable image post content.
	 *
	 * @param int $shoppable_image_post_id The ID of the shoppable image post.
	 * @return array The blocks found in the post content.
	 */
	private function get_shoppable_image_post_blocks( $shoppable_image_post_id ) {
		// Make sure the Shoppable Image post actually exists.
		$shoppable_image_post = get_post( $shoppable_image_post_id );

		// If the post doesn't actually exist, bail.
		if ( $shoppable_image_post ) {

			// If there are Shoppable Image blocks in post_content, array $blocks will have length.
			$blocks = (array) $this->find_blocks( parse_blocks( $shoppable_image_post->post_content ) );

			if ( is_array( $blocks ) ) {
				return $blocks;
			}
		}

		return array();
	}

	/**
	 * Public method to get blocks for shortcode usage.
	 *
	 * @param int $post_id The ID of the shoppable image post.
	 * @return array The blocks found in the post content.
	 */
	public function get_shoppable_image_post_blocks_public( $post_id ) {
    return $this->get_shoppable_image_post_blocks( $post_id );
	}

	/**
	 * Render callback for the dynamic shoppable image block.
	 *
	 * @param array  $selector_block_attributes The attributes of the block.
	 * @param string $content The content of the block.
	 * @return string The rendered output.
	 */
	public function render_callback_dynamic( $selector_block_attributes, $content ) {
		// The $shoppable_image_post_id is used in the 'templates/shoppable-image.php'.
		$shoppable_image_post_id = $this->get_shoppable_image_post_id( $selector_block_attributes );

		// Gutenberg block data from the shoppable image post.
		$blocks = $this->get_shoppable_image_post_blocks( $shoppable_image_post_id );

		// Use the new helper function.
		return $this->render_shoppable_image( $blocks, $shoppable_image_post_id, $content );
	}

	/**
	 * Render the shoppable image with the provided blocks and post ID.
	 *
	 * @param array  $blocks The blocks to render.
	 * @param int    $shoppable_image_post_id The ID of the shoppable image post.
	 * @param string $content The content to fallback to if the template output is empty.
	 * @return string The rendered output.
	 */
	private function render_shoppable_image( $blocks, $shoppable_image_post_id, $content = '' ) {
		if ( count( $blocks ) !== 0 ) {
			$editor_block_attributes = $this->get_the_block_attributes( $blocks );

			if ( is_array( $editor_block_attributes ) ) {
				// Define the variables you need in the template.
				$template_data = array(
					'shoppable_image_post_id' => $shoppable_image_post_id,
					'editor_block_attributes' => $editor_block_attributes,
					'content'                 => $content,
				);

				// Capture the template output.
				$output = $this->get_template_output( 'shoppable-image.php', $template_data );

				// Fallback to content if the template output is empty.
				if ( '' === $output && '' !== $content ) {
					$output = $content;
				}

				return $output;
			}
		}

		return $content;
	}

	/**
	 * Function to include a template and pass data to it.
	 *
	 * @param string $template_name Name of the template file.
	 * @param array  $data          Data to be passed to the template.
	 * @return string               The captured output from the template.
	 */
	private function get_template_output( $template_name, array $data = array() ) {
		// Extract data to variables.
		extract( $data ); // phpcs:ignore WordPress.PHP.DontExtract.extract_extract

		// Start output buffering.
		ob_start();

		// Include the template file.
		include WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/templates/' . $template_name;

		// Get the captured output.
		return ob_get_clean();
	}
}
