<?php

/**
 * Shoppable Image class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @version 1.0.0
 */

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImagePro
{
    public $version = '1.0.0';
    protected static $instance = null;

    // Instances of other classes
    public $blocks;
    public $post_type;
    public $admin;
    public $shortcode;
    public $rest_api;

    // Singleton pattern instance method
    public static function instance()
    {
        if (is_null(self::$instance)) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    // Constructor automatically calls init logic
    private function __construct()
    {
        $this->load_dependencies();
        $this->init();
    }

    private function init()
    {
        // Initialize all the components and store the instances
        $this->blocks = new ShoppableImageBlocks();
        $this->post_type = new ShoppableImagePostType();
        $this->admin = new ShoppableImageAdmin();
        $this->shortcode = new ShoppableImageShortcode($this->blocks);
        $this->rest_api = new ShoppableImageRestApi();

        // Call their init methods
        $this->blocks->init();
        $this->post_type->init();
        $this->admin->init();
        $this->shortcode->init();
        $this->rest_api->init();
    }

    private function load_dependencies()
    {
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-blocks.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-post-type.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-admin.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-shortcode.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-rest-api.php';
    }
}
