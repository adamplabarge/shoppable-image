<?php
/**
 * Shoppable Image Shortcode Class
 *
 * This class handles the shortcode functionality for shoppable images in WooCommerce.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Shortcode Class
 *
 * This class handles the shortcode functionality for shoppable images in WooCommerce.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */
class ShoppableImagePro_Shortcode {

	/**
	 * The instance of the ShoppableImageBlocks class.
	 *
	 * @var ShoppableImageBlocks
	 */
	protected $block;

	/**
	 * Constructor for the ShoppableImageShortcode class.
	 *
	 * Initializes the shortcode and sets up the necessary hooks.
	 *
	 * @param ShoppableImageBlocks $block_instance The instance of the ShoppableImageBlocks class.
	 */
	public function __construct( $block_instance ) {
		$this->block = $block_instance;
		add_shortcode( 'wpplugz-shoppable-image', array( $this, 'shoppable_image_shortcode' ) );
	}

	/**
	 * Renders the shoppable image shortcode.
	 *
	 * This function retrieves the shoppable image post ID from the shortcode attributes,
	 * fetches the associated blocks, and renders the shoppable image.
	 *
	 * @param array $atts The shortcode attributes.
	 * @return string The rendered shoppable image HTML.
	 */
	public function shoppable_image_shortcode( $atts ) {
		// Extract shortcode attributes.
		$atts = shortcode_atts(
			array(
				'id' => null, // Default value if not provided.
			),
			$atts,
			'wpplugz-shoppable-image'
		);

		// Get post ID from shortcode attribute.
		$shoppable_image_post_id = $atts['id'];

		// If post ID is not provided, return empty string.
		if ( ! empty( $shoppable_image_post_id ) ) {

			// Gutenberg block data from the shoppable image post.
			$blocks = $this->block->get_shoppable_image_post_blocks_public( $shoppable_image_post_id );

			// If Shoppable Image blocks are found.
			if ( count( $blocks ) !== 0 ) {
				// This is used in the 'templates/shoppable-image.php' file.
				$editor_block_attributes = $this->block->get_the_block_attributes_public( $blocks );

				if ( is_array( $editor_block_attributes ) ) {

					// Load the template file.
					ob_start(); // Start output buffering.

					include plugin_dir_path( __FILE__ ) . '../templates/shoppable-image.php';

					$output = ob_get_clean(); // Get the buffered content and clean the buffer.

					return $output;
				}
			}
		}

		return '';
	}
}
