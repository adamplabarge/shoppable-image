<?php
/**
 * Shoppable Image class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Class
 */
class ShoppableImage {



	/**
	 * Shoppable Image version.
	 *
	 * @var string
	 * @since 1.0.0
	 */
	public $version = '1.0.9';

	/**
	 * The single instance of the class.
	 *
	 * @var ShoppableImage
	 * @since 1.0.0
	 */
	protected static $instance = null;

	/**
	 * The Shoppable Image Post Type Name
	 *
	 * @var string
	 * @since 1.0.0
	 */
	private $shoppable_image_post_type = 'shoppable_image';

	/**
	 * Main Shoppable Image Instance.
	 *
	 * Ensures only one instance of Shoppable Image is loaded or can be loaded.
	 *
	 * @since 1.0.0
	 * @static
	 * @return ShoppableImage - Main instance.
	 */
	public static function instance() {
		if ( is_null( self::$instance ) ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Init handles all the class setup and actions/filter hooks.
	 *
	 * @since 1.0.0
	 */
	public function init() {
		// Initialize the Gutenberg blocks.
		add_action( 'init', array( $this, 'block_init' ) );

		// Enqueue the block assets to the front end.
		add_action( 'enqueue_block_assets', array( $this, 'block_assets' ) );

		// Create the shoppable-image custom post type and handle a Feature Media save.
		add_action( 'init', array( $this, 'add_post_type' ) );
		add_action( 'rest_prepare_shoppable_image', array( $this, 'prepare_embedded_media' ), 10, 3 );
		add_action( 'save_post', array( $this, 'force_featured_image' ) );

		// Util to add meta key and value to REST request.
		add_filter( 'rest_product_query', array( $this, 'rest_meta_key_query' ), 10, 2 );

		// Admin page actions and scripts.
		add_action( 'init', array( $this, 'admin_register_settings' ), 10 );
		add_action( 'admin_init', array( $this, 'maybe_initialize_defaults' ) );
		add_action( 'rest_api_init', array( $this, 'admin_register_settings' ), 10 );
		add_action( 'admin_menu', array( $this, 'admin_settings_page' ), 10 );
		add_action( 'admin_enqueue_scripts', array( $this, 'admin_scripts' ), 10 );
		add_action( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( $this, 'settings_link' ), 10 );

		// Remove blocks from admin.
		add_filter( 'init', array( $this, 'conditionally_deregister_block' ), 25, 2 );

		// Remove featured image from shoppable-image post.
		add_filter( 'post_thumbnail_html', array( $this, 'remove_shoppable_image_featured_image' ), 10, 3 );

		// Reposition the block script from header to footer.
		add_action( 'wp_print_scripts', array( $this, 'reposition_scripts' ), 1 );

		// Add shortcode for shoppable image.
		add_shortcode( 'wpplugz-shoppable-image', array( $this, 'shoppable_image_shortcode' ), 10, 1 );

		// Add the shoppable image post type columns and styles.
		add_filter( 'manage_shoppable_image_posts_columns', array( $this, 'add_featured_image_column' ) );
		add_action( 'manage_shoppable_image_posts_custom_column', array( $this, 'show_featured_image_column' ), 10, 2 );
		add_filter( 'manage_edit-shoppable_image_sortable_columns', array( $this, 'sortable_featured_image_column' ) );
		add_action( 'admin_head', array( $this, 'shoppable_image_admin_column_style' ) );
	}

	/**
	 * Add shortcode for shoppable image.
	 * [shoppable_image post_id="123"]
	 *
	 * @since 1.0.0
	 *
	 * @param array $atts The shortcode attributes.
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
			$blocks = $this->get_shoppable_image_post_blocks( $shoppable_image_post_id );

			// If Shoppable Image blocks are found.
			if ( count( $blocks ) !== 0 ) {
				// This is used in the 'templates/shoppable-image.php' file.
				$editor_block_attributes = $this->get_the_block_attributes( $blocks );

				if ( is_array( $editor_block_attributes ) ) {

					// Load the template file.
					ob_start(); // Start output buffering.

					include 'templates/shoppable-image.php';

					$output = ob_get_clean(); // Get the buffered content and clean the buffer.

					return $output;
				}
			}
		}

		return '';
	}

	/**
	 * Remove the featured image for the shoppable image post, as the featured image
	 * is used in the content area.
	 *
	 * @since 1.0.0
	 *
	 * @param string $html    The HTML for the featured image.
	 * @param int    $post_id The post ID.
	 * @return string         The HTML for the featured image, or empty string if shoppable image post.
	 */
	public function remove_shoppable_image_featured_image( $html, $post_id ) {
		$is_shoppable_image_post = $this->get_is_shoppable_image_post( $post_id );

		return is_single() && $is_shoppable_image_post ? '' : $html;
	}

	/**
	 * Initialize the Selector and Editor blocks.
	 *
	 * @since 1.0.0
	 */
	public function block_init() {
		register_block_type(
			__DIR__ . '/build/selector-block',
			array(
				'render_callback' => array( $this, 'render_callback_dynamic' ),
			)
		);

		register_block_type(
			__DIR__ . '/build/editor-block',
			array(
				'render_callback' => array( $this, 'render_callback_dynamic' ),
			)
		);
	}

	/**
	 * Enqueue the block assets to the front end.
	 *
	 * @since 1.0.6
	 */
	public function block_assets() {
		$plugin_dir = plugin_dir_path( __FILE__ );
		$plugin_url = plugin_dir_url( __FILE__ );
		$file_path  = $plugin_dir . 'build/selector-block/style-index.css';

		if ( file_exists( $file_path ) ) {
			wp_enqueue_style(
				'wpplugz-selector-block-style',
				$plugin_url . 'build/selector-block/style-index.css',
				array(),
				filemtime( $file_path )
			);
		}
	}

	/**
	 * Remove the Shoppable Image Editor Block from admin blocks.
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
	 * There does not seem to be a good way to set a Featured Media via React/JS in Gutenberg.
	 * This sets the Feature Media on the save hook.
	 *
	 * @since 1.0.0
	 *
	 * @param number $post_id   The Shoppable Image post id.
	 */
	public function force_featured_image( $post_id ) {
		$body = wp_kses_post( file_get_contents( 'php://input' ) );
		$json = json_decode( sanitize_text_field( $body ) );

		if ( null !== $json && property_exists( $json, 'featured_media' ) ) {
			set_post_thumbnail( $post_id, $json->featured_media );
		}
	}

	/**
	 * Add a way to do a meta_key and meta_value query from REST.
	 * For Shoppable Image is enables search WooCommerce product by SKU.
	 *
	 * @since 1.0.0
	 *
	 * @param array  $args      Meta query args for WP_Query.
	 * @param object $request POST request object.
	 */
	public function rest_meta_key_query( $args, $request ) {
		if ( null !== $request->get_param( 'metaKey' ) ) {
			$meta_key = $request->get_param( 'metaKey' );
			// phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key
			$args['meta_key'] = $meta_key;
			// phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value
			$args['meta_value'] = $request->get_param( 'metaValue' );
		}
		return $args;
	}

	/**
	 * A util to find a particular block in a block list.
	 *
	 * @since 1.0.0
	 *
	 * @param array  $blocks     Array of blocks used in a post.
	 * @param string $target    The target block to find. Default to editor-block.
	 * @return array
	 */
	public function find_blocks( $blocks, $target = 'wpplugz/editor-block' ) {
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
	 * Check is current post, or post by id, is a shoppable-image post type.
	 *
	 * @since 1.0.0
	 *
	 * @param int $id A WordPress post Id.
	 * @return bool
	 */
	private function get_is_shoppable_image_post( $id = false ) {
		$post_type = $id ? get_post_type( $id ) : get_post_type( get_the_ID() );

		return $post_type === $this->shoppable_image_post_type;
	}

	/**
	 * Get the shoppable image post id.
	 *
	 * @since 1.0.0
	 *
	 * @param (mixed) $block_attributes The post block attributes.
	 * @return int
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
	 * Gets the post block template data.
	 *
	 * @since 1.0.0
	 *
	 * @param object $shoppable_image_post_id The block attributes object.
	 * @return array Block data.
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
	 * Get the block attributes.
	 *
	 * @since 1.0.0
	 *
	 * @param (mixed) $blocks   The blocks from the post content.
	 * @return array            The block attributes array.
	 */
	private function get_the_block_attributes( $blocks ) {
		// There has to be a better way to do all this type safety checking!
		$block = (array) array_key_exists( 0, $blocks ) ? ( null === $blocks[0] ? array() : $blocks[0] ) : array();

		// Get the attributes from the block.
		$block_attributes = (array) array_key_exists( 'attrs', $block ) ? $block['attrs'] : array();

		return $block_attributes;
	}

	/**
	 * This handls the php template rendering of the shoppable image block.
	 * What is rendered on the front-end of the post using the block.
	 *
	 * @since 1.0.0
	 *
	 * @param array  $selector_block_attributes   The block attributes from the Selector block.
	 * @param string $content                     Output of render content.
	 * @return string                             The $content or template $output+$content.
	 */
	public function render_callback_dynamic( $selector_block_attributes, $content ) {
		// The $shoppable_image_post_id is used in the 'templates/shoppable-image.php'.
		$shoppable_image_post_id = $this->get_shoppable_image_post_id( $selector_block_attributes );

		// Gutenberg block data from the shoppable image post.
		$blocks = $this->get_shoppable_image_post_blocks( $shoppable_image_post_id );

		// If Shoppable Image blocks are found.
		if ( count( $blocks ) !== 0 ) {
			// This is used in the 'templates/shoppable-image.php' file.
			$editor_block_attributes = $this->get_the_block_attributes( $blocks );

			if ( is_array( $editor_block_attributes ) ) {
				// Capture the template output.
				ob_start();

				include 'templates/shoppable-image.php';

				$output = ob_get_clean();

				if ( '' === $output ) {
					$output = $content;
				}

				return $output;
			}
		}

		return $content;
	}

	/**
	 * Prepare the embedded media for the shoppable image post type.
	 * @since 1.0.9
	 */
	public function prepare_embedded_media( $response, $post, $request ) {
		$data = $response->get_data();

    if ( $data['featured_media'] ) {
        $media_id = $data['featured_media'];
        $media_post = get_post( $media_id );
        if ( $media_post ) {
            $response->data['_embedded']['wp:featuredmedia'] = [
                [
                    'id'            => $media_post->ID,
                    'source_url'    => wp_get_attachment_url( $media_post->ID ),
                    'media_details' => wp_get_attachment_metadata( $media_post->ID ),
                    'media_type'    => get_post_mime_type( $media_post->ID ),
                    'title'         => [ 'rendered' => $media_post->post_title ],
                    'caption'       => [ 'rendered' => $media_post->post_excerpt ],
                ]
            ];
        }
    }

    return $response;
	}

	/**
	 * Add the Shoppable Image custom post type and it's configs.
	 * Notice the template to force a template in the admin UI.
	 *
	 * @since 1.0.0
	 */
	public function add_post_type() {

		// phpcs:ignore -- using base64_encode for benign SVG encoding
		// Encoding image string to use in a data URI.
		// phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation.base64_encode
		$menu_icon = base64_encode( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="#a7aaad" d="M71.11,0h881.78c39.25,0,71.11,31.86,71.11,71.11v881.78c0,39.25-31.86,71.11-71.11,71.11H71.11c-39.25,0-71.11-31.86-71.11-71.11V71.11C0,31.86,31.86,0,71.11,0ZM910.22,910.22V113.78H113.78v796.44h796.44ZM426.67,284.44c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33ZM853.33,227.56v568.89c0,31.29-25.6,56.89-56.89,56.89H227.56c-31.29,0-56.89-25.6-56.89-56.89v-398.22c113.78,0,95.81,108.79,209.59,108.79s170.67-284.44,473.08-279.45ZM803.24,519.86c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33ZM632.57,690.53c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33Z"/></svg>' );

		$labels = array(
			'name'                  => _x( 'Shoppable Image', 'Post Type General Name', 'wpplugz-shoppable-image' ),
			'singular_name'         => _x( 'Shoppable Image', 'Post Type Singular Name', 'wpplugz-shoppable-image' ),
			'menu_name'             => __( 'Shoppable Image', 'wpplugz-shoppable-image' ),
			'name_admin_bar'        => __( 'Shoppable Image', 'wpplugz-shoppable-image' ),
			'archives'              => __( 'Shoppable Image Archives', 'wpplugz-shoppable-image' ),
			'attributes'            => __( 'Shoppable Image Attributes', 'wpplugz-shoppable-image' ),
			'parent_item_colon'     => __( 'Parent Shoppable Image:', 'wpplugz-shoppable-image' ),
			'all_items'             => __( 'All Shoppable Images', 'wpplugz-shoppable-image' ),
			'add_new_item'          => __( 'Add New Shoppable Image', 'wpplugz-shoppable-image' ),
			'add_new'               => __( 'Add New Shoppable Image', 'wpplugz-shoppable-image' ),
			'new_item'              => __( 'New Shoppable Image', 'wpplugz-shoppable-image' ),
			'edit_item'             => __( 'Edit Shoppable Image', 'wpplugz-shoppable-image' ),
			'update_item'           => __( 'Update Shoppable Image', 'wpplugz-shoppable-image' ),
			'view_item'             => __( 'View Shoppable Image', 'wpplugz-shoppable-image' ),
			'view_items'            => __( 'View Shoppable Images', 'wpplugz-shoppable-image' ),
			'search_items'          => __( 'Search Shoppable Image', 'wpplugz-shoppable-image' ),
			'not_found'             => __( 'Not found', 'wpplugz-shoppable-image' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'wpplugz-shoppable-image' ),
			'featured_image'        => __( 'Featured Image', 'wpplugz-shoppable-image' ),
			'set_featured_image'    => __( 'Set featured image', 'wpplugz-shoppable-image' ),
			'remove_featured_image' => __( 'Remove featured image', 'wpplugz-shoppable-image' ),
			'use_featured_image'    => __( 'Use as featured image', 'wpplugz-shoppable-image' ),
			'insert_into_item'      => __( 'Insert into item', 'wpplugz-shoppable-image' ),
			'uploaded_to_this_item' => __( 'Uploaded to this item', 'wpplugz-shoppable-image' ),
			'items_list'            => __( 'Shoppable Images list', 'wpplugz-shoppable-image' ),
			'items_list_navigation' => __( 'Shoppable Images list navigation', 'wpplugz-shoppable-image' ),
			'filter_items_list'     => __( 'Filter items list', 'wpplugz-shoppable-image' ),
		);
		$args   = array(
			'label'               => __( 'Shoppable Image', 'wpplugz-shoppable-image' ),
			'description'         => __( 'Shoppable Image Description', 'wpplugz-shoppable-image' ),
			'labels'              => $labels,
			'hierarchical'        => false,
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 30,
			'menu_icon'           => 'data:image/svg+xml;base64,' . $menu_icon,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => true,
			'exclude_from_search' => false,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
			'supports'            => array( 'title', 'thumbnail', 'editor' ),
			'show_in_rest'        => true,
			'template_lock'       => 'all',
			'template'            => array(
				array(
					'wpplugz/editor-block',
					array(
						'placeholder' => 'Shoppable Image',
					),
				),
			),
		);

		register_post_type( $this->shoppable_image_post_type, $args );
	}

	/**
	 * Register all the configuration settings for the plugin.
	 * Also sets setting defaults.
	 *
	 * Admin Settings Page
	 *
	 * @since 1.0.0
	 */
	public function admin_register_settings() {
		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_global',
			array(
				'default'           => 'circle',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_icon_global',
			array(
				'default'           => 'icon-point',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_color_global',
			array(
				'default'           => '#ffffff',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_icon_color_global',
			array(
				'default'           => '#00000024',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		// @since 1.1.0
		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_show_product_image_global',
			array(
				'default'           => true,
				'show_in_rest'      => true,
				'type'              => 'boolean',
				'sanitize_callback' => array( $this, 'sanitize_boolean' ),
			)
		);
	}

	/**
	 * Sanitizes boolean values for settings.
	 *
	 * This function is used to ensure that boolean settings are stored correctly.
	 *
	 * @since 1.1.0
	 *
	 * @param mixed $value The value to sanitize.
	 * @return bool The sanitized boolean value.
	 */
	public function sanitize_boolean( $value ) {
		return (bool) $value;
	}

	/**
	 * Activates the Shoppable Image plugin by adding default options.
	 *
	 * This function is called when the plugin is activated.
	 *
	 * @since 1.1.0
	 */
	public function maybe_initialize_defaults() {
		/**
		 * Check if the default options have been set.
		 * If not, set them to their initial values.
		 * This ensures that the plugin has a consistent starting point.
		 * The options are set only once to avoid overwriting user settings.
		 * This is a one-time initialization.
		 */
		if ( ! get_option( 'wpplugz_shoppable_image_defaults_set' ) ) {
			// Only run this once.
			update_option( 'wpplugz_shoppable_image_dot_global', 'circle' );
			update_option( 'wpplugz_shoppable_image_dot_icon_global', 'icon-point' );
			update_option( 'wpplugz_shoppable_image_dot_color_global', '#ea5127' );
			update_option( 'wpplugz_shoppable_image_dot_icon_color_global', '#ffffff' );
			update_option( 'wpplugz_shoppable_image_show_product_image_global', true );

			// Mark as initialized.
			update_option( 'wpplugz_shoppable_image_defaults_set', true );
		}
	}

	/**
	 * Create the settings page. It is a React app.
	 *
	 * Admin Settings Page
	 *
	 * @since 1.0.0
	 */
	public function admin_settings_page() {
		add_submenu_page(
			'edit.php?post_type=shoppable_image',
			__( 'Settings', 'wpplugz-shoppable-image' ),
			__( 'Settings', 'wpplugz-shoppable-image' ),
			'manage_options',
			'shoppable_image_plugin',
			function () {
				?>
			<div id="wpplugz-shoppable-image-admin"></div>
					<?php
			},
		);
	}

	/**
	 * Check if the current admin page is the Shoppable Image settings page.
	 *
	 * @since 1.1.0
	 *
	 * @return bool
	 */
	private function is_shoppable_image_settings_page() {
		// phpcs:ignore WordPress.Security.NonceVerification -- Just checking page slug, no form data processed
		return isset( $_GET['page'] ) && sanitize_text_field( wp_unslash( $_GET['page'] ) ) === 'shoppable_image_plugin';
	}

	/**
	 * Handle loading the built React app and CSS for Shoppable Image admin page.
	 *
	 * Admin Settings Page
	 *
	 * @since 1.0.0
	 */
	public function admin_scripts() {
		if ( ! $this->is_shoppable_image_settings_page() ) {
			return;
		}

		$dir = __DIR__;

		$script_asset_path = "$dir/build/admin.asset.php";

		$admin_js     = 'build/admin.js';
		$script_asset = require $script_asset_path;

		wp_enqueue_script(
			'wpplugz-shoppable-image-plugin-admin-editor',
			plugins_url( $admin_js, __FILE__ ),
			$script_asset['dependencies'],
			$script_asset['version'],
			false
		);

		$editor_settings = wp_get_global_settings( array(), 'core/block-editor' );

		$theme_colors = isset( $editor_settings['color']['palette']['theme'] )
			? $editor_settings['color']['palette']['theme']
			: array();

		wp_localize_script(
			'wpplugz-shoppable-image-plugin-admin-editor',
			'WpplugzAdminData',
			array(
				'themeColors' => $theme_colors ?? array(),
			)
		);

		$admin_css = 'build/admin.css';

		wp_enqueue_style(
			'wpplugz-shoppable-image-plugin-admin',
			plugins_url( $admin_css, __FILE__ ),
			array( 'wp-components' ),
			filemtime( "$dir/$admin_css" )
		);

		wp_dequeue_script( 'wpplugz-editor-block-script' );

		wp_enqueue_style( 'generate-block-editor' );
	}

	/**
	 * Remove the block registered script from the header and move to footer.
	 * Can be removed and configure in block.json if this issue is addressed.
	 * Issue: https://github.com/WordPress/gutenberg/issues/46954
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
			filemtime( plugin_dir_path( __FILE__ ) . $js ),
			true
		);
	}

	/**
	 * Add custom action links to the plugin activation card.
	 *
	 * @since 1.0.0
	 *
	 * @param array $actions    Actions from plugins activation card.
	 * @return array            Merged all actions.
	 */
	public function settings_link( $actions ): array {
		$label = esc_html__( 'Settings', 'wpplugz-shoppable-image' );

		$mylinks = array(
			'<a href="' . admin_url( 'edit.php?post_type=shoppable_image&page=shoppable_image_plugin' ) . '">' . $label . '</a>',
		);

		$actions = array_merge( $actions, $mylinks );

		return $actions;
	}

	/**
	 * Add a new column to the Shoppable Image post type admin list.
	 *
	 * @since 1.0.0
	 *
	 * @param array $columns The existing columns.
	 * @return array         The modified columns with the new featured image column.
	 */
	public function add_featured_image_column( $columns ) {
		// Place the image column before the title.
		$new_columns = array();

		foreach ( $columns as $key => $value ) {
			if ( 'cb' === $key ) {
				$new_columns[ $key ]           = $value;
				$new_columns['featured_image'] = __( 'Image', 'wpplugz-shoppable-image' );
			} else {
				$new_columns[ $key ] = $value;
			}
		}

		return $new_columns;
	}

	/**
	 * Show the featured image in the new column.
	 *
	 * @since 1.0.0
	 *
	 * @param string $column   The column name.
	 * @param int    $post_id  The post ID.
	 */
	public function show_featured_image_column( $column, $post_id ) {
		if ( 'featured_image' === $column ) {
			$thumbnail = get_the_post_thumbnail( $post_id, array( 60, 60 ) );
			echo $thumbnail ? wp_kses_post( $thumbnail ) : '—';
		}
	}

	/**
	 * Make the featured image column sortable.
	 *
	 * @since 1.0.0
	 *
	 * @param array $columns The existing sortable columns.
	 * @return array         The modified sortable columns.
	 */
	public function sortable_featured_image_column( $columns ) {
		// Not really sortable, but keeps consistent.
		return $columns;
	}

	/**
	 * Add custom styles for the featured image column in the admin list.
	 *
	 * @since 1.0.0
	 */
	public function shoppable_image_admin_column_style() {
		$screen = get_current_screen();
		if ( $screen && 'shoppable_image' === $screen->post_type ) {

			echo '<style>
  .column-featured_image { width: 70px; text-align: center; }
  .column-featured_image img { border-radius: 4px; }
</style>';
		}
	}
}
