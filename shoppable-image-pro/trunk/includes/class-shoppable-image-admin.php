<?php

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageAdmin
{
    /**
     * Constructor for the Shoppable Image Admin class.
     *
     * Initializes the plugin settings, admin menu, scripts, and action links.
     *
     * @since 1.0.0
     */
    public function __construct()
    {
        add_action('init', array($this, 'admin_register_settings'), 10);
        add_action('rest_api_init', array($this, 'admin_register_settings'), 10);
        add_action('admin_menu', array($this, 'admin_settings_page'), 10);
        add_action('admin_enqueue_scripts', array($this, 'admin_scripts'), 10);
        add_filter('plugin_action_links_' . plugin_basename(__FILE__), array($this, 'settings_link'), 10);
    }

    /**
     * Registers settings for the Shoppable Image plugin.
     *
     * @since 1.0.0
     */
    public function admin_register_settings()
    {
        register_setting(
            'wpplugz_shoppable_image_plugin_settings',
            'wpplugz_shoppable_image_dot_global',
            array(
                'default'      => 'circle',
                'show_in_rest' => true,
                'type'         => 'string',
            )
        );

        register_setting(
            'wpplugz_shoppable_image_plugin_settings',
            'wpplugz_shoppable_image_dot_icon_global',
            array(
                'default'      => 'icon-point',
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

        // @since 1.0.1
        register_setting(
            'wpplugz_shoppable_image_plugin_settings',
            'wpplugz_shoppable_image_show_product_image_global',
            array(
                'default'      => true,
                'show_in_rest' => true,
                'type'         => 'boolean',
                'sanitize_callback' => array($this, 'sanitize_boolean')
            )
        );
    }

    /**
     * Sanitize boolean values for settings.
     *
     * @since 1.0.1
     *
     * @param mixed $value The value to sanitize.
     * @return bool        Sanitized boolean value.
     */
    public function sanitize_boolean($value)
    {
        return (bool) $value;
    }

    /**
     * Adds a submenu page under the Shoppable Image post type menu.
     *
     * @since 1.0.0
     */
    public function admin_settings_page()
    {
        add_submenu_page(
            'edit.php?post_type=shoppable_image',
            __('Settings', 'wpplugz-shoppable-image-pro'),
            __('Settings', 'wpplugz-shoppable-image-pro'),
            'manage_options',
            'shoppable_image_plugin',
            function () {
?>
            <div id="wpplugz-shoppable-image-pro-admin"></div>
<?php
            },
        );
    }

    /**
     * Enqueues admin scripts and styles.
     *
     * @since 1.0.0
     */
    public function admin_scripts()
    {
        $plugin_dir = WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR;
        $script_asset_path = "$plugin_dir/build/admin.asset.php";

        $admin_js     = '../build/admin.js';
        $script_asset = require $script_asset_path;

        $editor_settings = wp_get_global_settings([], 'core/block-editor');
        $theme_colors = isset($editor_settings['color']['palette']['theme'])
            ? $editor_settings['color']['palette']['theme']
            : [];

        wp_enqueue_script(
            'wpplugz-shoppable-image-pro-plugin-admin-editor',
            plugins_url($admin_js, __FILE__),
            $script_asset['dependencies'],
            $script_asset['version'],
            false
        );

        wp_localize_script(
            'wpplugz-shoppable-image-pro-plugin-admin-editor',
            'WpplugzAdminData',
            [
                'themeColors' => $theme_colors ?? [],
            ]
        );

        $admin_css = '../build/admin.css';

        wp_enqueue_style(
            'wpplugz-shoppable-image-pro-plugin-admin',
            plugins_url($admin_css, __FILE__),
            array('wp-components'),
            filemtime("$plugin_dir/$admin_css")
        );

        wp_dequeue_script('wpplugz-editor-block-script');
    }


    /**
     * Adds a settings link to the plugin action links.
     *
     * @since 1.0.0
     *
     * @param array $actions Existing action links.
     * @return array Modified action links with settings link added.
     */
    public function settings_link($actions): array
    {
        $label = esc_html__('Settings', 'wpplugz-shoppable-image-pro');

        $mylinks = array(
            '<a href="' . admin_url('edit.php?post_type=shoppable_image&page=shoppable_image_plugin') . '">' . $label . '</a>',
        );

        $actions = array_merge($actions, $mylinks);

        return $actions;
    }
}
