<?php
/**
 * Shoppable Image class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image
 * @version 1.0.0
 */

defined( 'ABSPATH' ) || exit;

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
	public $version = '1.0.0';

	/**
	 * The single instance of the class.
	 *
	 * @var ShoppableImage
	 * @since 1.0.0
	 */
	protected static $_instance = null;

	/**
	 * Main WooCommerce Instance.
	 *
	 * Ensures only one instance of WooCommerce is loaded or can be loaded.
	 *
	 * @since 1.0.0
	 * @static
	 * @return ShoppableImage - Main instance.
	 */
	public static function instance() {
		if ( is_null( self::$_instance ) ) {
			self::$_instance = new self();
		}
		return self::$_instance;
	}

	/**
	 * Init handles all the class setup and actions/filter hooks.
	 */
	public function init() {

		// block init
		add_action( 'init', array( $this, 'block_init' ) );

		// shoppable image custom post type
		add_action( 'init', array( $this, 'add_post_type' ) );
		add_action( 'save_post', array( $this, 'force_featured_image' ) );

		// util to add shoppable images to search results
		add_filter( 'rest_product_query', array( $this, 'rest_meta_key_query' ), 10, 2 );

		// admin settings page
		add_action( 'init', array( $this, 'admin_register_settings' ), 10 );
		add_action( 'admin_menu', array( $this, 'admin_settings_page' ), 10 );
		add_action( 'admin_enqueue_scripts', array( $this, 'admin_scripts' ), 10 );
		add_action( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( $this, 'settings_link' ), 10 );

		add_filter( 'allowed_block_types_all', array( $this, 'remove_blocks_type' ), 25, 2 );
	}

	public function remove_blocks_type( $allowed_block_types, $editor_context ) {
		$blocks = WP_Block_Type_Registry::get_instance()->get_all_registered();

		unset( $blocks['wp-plugz/editor-block'] );

		return array_keys( $blocks );
	}


	public function force_featured_image( $post_id ) {
		// set the featured image
		$body = file_get_contents( 'php://input' );
		$json = json_decode( sanitize_text_field( $body ) );

		if ( $json != null && property_exists( $json, 'featured_media' ) ) {
			set_post_thumbnail( $post_id, $json->featured_media );
		}
	}

	public function rest_meta_key_query( array $args, object $request ) {
		if ( $meta_key = $request->get_param( 'metaKey' ) ) {
			$args['meta_key']   = $meta_key;
			$args['meta_value'] = $request->get_param( 'metaValue' );
		}
		return $args;
	}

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

	public function find_blocks( array $blocks, string $type = 'wp-plugz/editor-block' ) : array {
		$matches = array();

		foreach ( $blocks as $block ) {
			if ( $block['blockName'] === $type ) {
				$matches[] = $block;
			}

			if ( count( $block['innerBlocks'] ) ) {
				$matches = array_merge(
					$matches,
					$this->find_blocks( $block['innerBlocks'], $type )
				);
			}
		}

		return $matches;
	}

	public function render_callback_dynamic( array $block_attributes, string $content ) : string {

		$attributes = (object) $block_attributes;
		$postId     = (int) property_exists( $attributes, 'shoppableImagePostId' ) ? $attributes->shoppableImagePostId : 0;

		// make sure the shoppable image post actually exists
		$post = get_post( $postId );

		if ( $post ) {
			$post   = (object) get_post( $postId );
			$blocks = (array) $this->find_blocks( parse_blocks( $post->post_content ) );
			if ( is_array( $blocks ) ) {
				$block            = (array) array_key_exists( 0, $blocks ) ? ( $blocks[0] === null ? array() : $blocks[0] ) : array();
				$block_attributes = (array) array_key_exists( 'attrs', $block ) ? $block['attrs'] : $block_attributes;
			} else {
				return '';
			}

			ob_start();
			include 'templates/shoppable-image.php';
			(string) $output = ob_get_clean();

			if ( $output === '' ) {
				$output = (string) $content;
			}

			return $output;
		}

		return '';
	}

	public function add_post_type() {
		(array) $labels = array(
			'name'                  => _x( 'Shoppable Images', 'Post Type General Name', 'text_domain' ),
			'singular_name'         => _x( 'Shoppable', 'Post Type Singular Name', 'text_domain' ),
			'menu_name'             => __( 'Shoppable Images', 'text_domain' ),
			'name_admin_bar'        => __( 'Shoppable', 'text_domain' ),
			'archives'              => __( 'Shoppable Image Archives', 'text_domain' ),
			'attributes'            => __( 'Shoppable Image Attributes', 'text_domain' ),
			'parent_item_colon'     => __( 'Parent Shoppable Image:', 'text_domain' ),
			'all_items'             => __( 'All Shoppable Images', 'text_domain' ),
			'add_new_item'          => __( 'Add New Shoppable Image', 'text_domain' ),
			'add_new'               => __( 'Add New', 'text_domain' ),
			'new_item'              => __( 'New Shoppable Image', 'text_domain' ),
			'edit_item'             => __( 'Edit Shoppable Image', 'text_domain' ),
			'update_item'           => __( 'Update Shoppable Image', 'text_domain' ),
			'view_item'             => __( 'View Shoppable Image', 'text_domain' ),
			'view_items'            => __( 'View Shoppable Images', 'text_domain' ),
			'search_items'          => __( 'Search Shoppable Image', 'text_domain' ),
			'not_found'             => __( 'Not found', 'text_domain' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'text_domain' ),
			'featured_image'        => __( 'Featured Image', 'text_domain' ),
			'set_featured_image'    => __( 'Set featured image', 'text_domain' ),
			'remove_featured_image' => __( 'Remove featured image', 'text_domain' ),
			'use_featured_image'    => __( 'Use as featured image', 'text_domain' ),
			'insert_into_item'      => __( 'Insert into item', 'text_domain' ),
			'uploaded_to_this_item' => __( 'Uploaded to this item', 'text_domain' ),
			'items_list'            => __( 'Shoppable Images list', 'text_domain' ),
			'items_list_navigation' => __( 'Shoppable Images list navigation', 'text_domain' ),
			'filter_items_list'     => __( 'Filter items list', 'text_domain' ),
		);
		(array) $args   = array(
			'label'               => __( 'Shoppable Image', 'text_domain' ),
			'description'         => __( 'Shoppable Image Description', 'text_domain' ),
			'labels'              => $labels,
			// 'supports'              => array('thumbnail'),
			'taxonomies'          => array( 'category' ),
			'hierarchical'        => false,
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 5,
			'menu_icon'           => 'data:image/svg+xml;base64,' . base64_encode( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18"><path d="m1.25,0h15.5c.69,0,1.25.56,1.25,1.25v15.5c0,.69-.56,1.25-1.25,1.25H1.25c-.69,0-1.25-.56-1.25-1.25V1.25C0,.56.56,0,1.25,0Zm14.75,16V2H2v14h14ZM7.5,5c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Zm7.5-1v10c0,.55-.45,1-1,1H4c-.55,0-1-.45-1-1v-7c2,0,1.68,1.91,3.68,1.91s3-5,8.32-4.91Zm-.88,5.14c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Zm-3,3c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Z" /></svg>' ),
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => true,
			'exclude_from_search' => false,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
			'show_in_rest'        => true,
			'template_lock'       => 'all',
			'template'            => array(
				array(
					'wp-plugz/editor-block',
					array(
						'placeholder' => 'Shoppable Image',
					),
				),
			),
		);

		register_post_type( 'shoppable_image', $args );
	}

	public function admin_register_settings() {
		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_global',
			array(
				'default'      => 'one',
				'show_in_rest' => true,
				'type'         => 'string',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_icon_global',
			array(
				'default'      => 'one',
				'show_in_rest' => true,
				'type'         => 'string',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_color_global',
			array(
				'default'      => '#fff',
				'show_in_rest' => true,
				'type'         => 'string',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_icon_color_global',
			array(
				'default'      => '#000',
				'show_in_rest' => true,
				'type'         => 'string',
			)
		);
	}

	public function admin_settings_page() {
		add_submenu_page(
			'edit.php?post_type=shoppable_image',
			__( 'Settings', 'shoppable-image-plugin' ),
			__( 'Settings', 'shoppable-image-plugin' ),
			'manage_options',
			'shoppable_image_plugin',
			function() {
				?>
			<div id="shoppable-image-settings"></div>
				<?php
			},
		);
	}

	public function settings_link( $actions ) : array {
		$label = esc_html__( 'Settings', 'shoppable-image-plugin' );

		$mylinks = array(
			'<a href="' . admin_url( 'edit.php?post_type=shoppable_image&page=shoppable_image_plugin' ) . '">' . $label . '</a>',
		);

		$actions = array_merge( $actions, $mylinks );

		return $actions;
	}

	public function admin_scripts() {
		$dir = __DIR__;

		$script_asset_path = "$dir/build/admin.asset.php";

		$admin_js     = 'build/admin.js';
		$script_asset = require $script_asset_path;

		wp_enqueue_script(
			'wpplugz-shoppable-image-plugin-admin-editor',
			plugins_url( $admin_js, __FILE__ ),
			$script_asset['dependencies'],
			$script_asset['version']
		);
		wp_set_script_translations( 'wpplugz-shoppable-image-plugin-block-editor', 'wholesome-plugin' );

		$admin_css = 'build/admin.css';

		wp_enqueue_style(
			'wpplugz-shoppable-image-plugin-admin',
			plugins_url( $admin_css, __FILE__ ),
			array( 'wp-components' ),
			filemtime( "$dir/$admin_css" )
		);

		wp_dequeue_script( 'wp-plugz-editor-block-script' );
	}

}
