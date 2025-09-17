<?php
/**
 * Shoppable Image class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Pro class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @version 1.0.0
 */
class ShoppableImagePro {

	/**
	 * Plugin version.
	 * This should be updated with each release.
	 *
	 * @var string
	 * @since 1.0.0
	 */
	public $version = '1.0.0';

	/**
	 * Singleton instance.
	 * This is used to implement the singleton pattern,
	 * ensuring that only one instance of this class exists.
	 *
	 * @var $instance
	 * @since 1.0.0
	 */
	protected static $instance = null;

	/**
	 * Components of the plugin.
	 * These are the various parts of the plugin that handle different functionalities.
	 * Each component is responsible for a specific aspect of the shoppable image functionality.
	 *
	 * @var $block
	 * @since 1.0.0
	 */
	public $block;

	/**
	 * Post type for shoppable images.
	 * This handles the custom post type for shoppable images,
	 * allowing users to create and manage shoppable images in the WordPress admin.
	 *
	 * @var $post_type
	 * @since 1.0.0
	 */
	public $post_type;

	/**
	 * Admin functionality for shoppable images.
	 * This handles the admin interface for managing shoppable images,
	 * including settings, options, and any admin-specific features.
	 *
	 * @var $admin
	 * @since 1.0.0
	 */
	public $admin;

	/**
	 * Shortcode functionality for shoppable images.
	 * This handles the shortcode that allows users to embed shoppable images
	 * in posts and pages, making it easy to display shoppable content.
	 *
	 * @var $shortcode
	 * @since 1.0.0
	 */
	public $shortcode;

	/**
	 * REST API functionality for shoppable images.
	 * This handles the REST API endpoints for shoppable images,
	 * allowing external applications and services to interact with shoppable images.
	 *
	 * @var $rest_api
	 * @since 1.0.0
	 */
	public $rest_api;

	/**
	 * Single template product list for shoppable images.
	 * This handles the display of a list of products associated with a shoppable image,
	 * typically used in single product templates to show related products.
	 *
	 * @var $single_template_product_list
	 * @since 1.0.0
	 */
	public $single_template_product_list;

	/**
	 * Posts columns for shoppable images.
	 * This handles the custom columns in the WordPress admin post list for shoppable images,
	 * allowing users to see additional information about shoppable images at a glance.
	 *
	 * @var $posts_columns
	 * @since 1.0.0
	 */
	public $posts_columns;

	/**
	 * Get the singleton instance of the ShoppableImagePro class.
	 * This method implements the singleton pattern, ensuring that only one instance of this class exists.
	 *
	 * @return ShoppableImagePro
	 * @since 1.0.0
	 */
	public static function instance() {
		if ( is_null( self::$instance ) ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor automatically calls init logic.
	 * This method is private to enforce the singleton pattern,
	 * ensuring that the class cannot be instantiated directly from outside.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	private function __construct() {
		$this->load_dependencies();
		$this->init();
	}

	/**
	 * Initialize the plugin components.
	 * This method sets up all the components of the plugin,
	 * creating instances of each component and storing them in class properties.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	private function init() {
		$this->block                        = new ShoppableImagePro_Block();
		$this->post_type                    = new ShoppableImagePro_PostType();
		$this->admin                        = new ShoppableImagePro_Admin();
		$this->shortcode                    = new ShoppableImagePro_Shortcode( $this->block );
		$this->rest_api                     = new ShoppableImagePro_Rest_Api();
		$this->single_template_product_list = new ShoppableImagePro_Single_Template_Product_List();
		$this->posts_columns                = new ShoppableImagePro_Posts_Columns();
	}

	/**
	 * Load the plugin dependencies.
	 * This method includes all the necessary files for the plugin to function,
	 * ensuring that all components are available when the plugin is loaded.
	 *
	 * @since 1.0.0
	 */
	private function load_dependencies() {
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-block.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-posttype.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-admin.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-shortcode.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-rest-api.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-single-template-product-list.php';
		require_once plugin_dir_path( __FILE__ ) . 'includes/class-shoppableimagepro-posts-columns.php';
	}
}
