<?php
/**
 * Shoppable Image class.
 *
 * The one and only class for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

class ShoppableImagePro {
    public $version = '1.0.0';
    protected static $instance = null;

    // Singleton pattern instance method
    public static function instance() {
        if (is_null(self::$instance)) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    // Constructor automatically calls init logic
    private function __construct() {
        $this->load_dependencies();
        $this->init();
    }

    private function init() {
        (new ShoppableImageBlocks())->init();
        (new ShoppableImagePostType())->init();
        (new ShoppableImageAdmin())->init();
        (new ShoppableImageShortcode())->init();
    }

    private function load_dependencies() {
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-blocks.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-post-type.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-admin.php';
        require_once plugin_dir_path(__FILE__) . 'includes/class-shoppable-image-shortcode.php';
    }
}
