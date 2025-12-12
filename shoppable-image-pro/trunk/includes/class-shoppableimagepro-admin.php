<?php
/**
 * Shoppable Image Admin Class
 *
 * This class handles the admin functionality for the Shoppable Image plugin.
 * It includes settings registration, admin menu creation, script enqueuing,
 * and action links for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Admin Class
 *
 * This class handles the admin functionality for the Shoppable Image plugin.
 * It includes settings registration, admin menu creation, script enqueuing,
 * and action links for the plugin.
 *
 * @package wpplugz-shoppable-image-pro
 * @since 1.0.0
 */
class ShoppableImagePro_Admin {
	/**
	 * Constructor for the Shoppable Image Admin class.
	 *
	 * Initializes the plugin settings, admin menu, scripts, and action links.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		add_action( 'init', array( $this, 'admin_register_settings' ), 10 );
		add_action( 'rest_api_init', array( $this, 'admin_register_settings' ), 10 );
		add_action( 'admin_menu', array( $this, 'admin_settings_page' ), 10 );
		add_action( 'admin_enqueue_scripts', array( $this, 'admin_scripts' ), 10 );
		add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( $this, 'settings_link' ), 10 );
		add_action( 'admin_init', array( $this, 'maybe_initialize_defaults' ) );
	}

	/**
	 * Registers settings for the Shoppable Image plugin.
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
				'default'           => '#ea5127',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_dot_icon_color_global',
			array(
				'default'           => '#ffffff',
				'show_in_rest'      => true,
				'type'              => 'string',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		// @since 1.0.2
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

		// @since 1.0.2
		register_setting(
			'wpplugz_shoppable_image_plugin_settings',
			'wpplugz_shoppable_image_show_dot_animation_global',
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
	 * @since 1.0.2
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
	 * @since 1.0.2
	 */
	public function maybe_initialize_defaults() {

		/**
		 * Check if the default options have already been set.
		 * If not, set them to ensure the plugin has a consistent starting point.
		 * This prevents overwriting user settings on subsequent activations.
		 */
		if ( ! get_option( 'wpplugz_shoppable_image_defaults_set' ) ) {
			// Only run this once.
			update_option( 'wpplugz_shoppable_image_dot_global', 'circle' );
			update_option( 'wpplugz_shoppable_image_dot_icon_global', 'icon-point' );
			update_option( 'wpplugz_shoppable_image_dot_color_global', '#ea5127' );
			update_option( 'wpplugz_shoppable_image_dot_icon_color_global', '#ffffff' );
			update_option( 'wpplugz_shoppable_image_show_product_image_global', true );
			update_option( 'wpplugz_shoppable_image_show_dot_animation_global', true );

			// Mark as initialized.
			update_option( 'wpplugz_shoppable_image_defaults_set', true );
		}
	}

	/**
	 * Adds a submenu page under the Shoppable Image post type menu.
	 *
	 * @since 1.0.0
	 */
	public function admin_settings_page() {
		add_submenu_page(
			'edit.php?post_type=shoppable_image',
			__( 'Settings', 'wpplugz-shoppable-image-pro' ),
			__( 'Settings', 'wpplugz-shoppable-image-pro' ),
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
	 * Check if the current admin page is the Shoppable Image settings page.
	 *
	 * @since 1.1.0
	 *
	 * @return bool
	 */
	private function is_shoppable_image_settings_page() {
		// phpcs:ignore WordPress.Security.NonceVerification -- Just checking page slug, no form data processed
		return isset( $_GET['page'] ) && 'shoppable_image_plugin' === $_GET['page'];
	}

	/**
	 * Enqueues admin scripts and styles.
	 *
	 * @since 1.0.0
	 */
	public function admin_scripts() {
		if ( ! $this->is_shoppable_image_settings_page() ) {
			return;
		}

		$plugin_dir = WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR;

		$script_asset_path = "$plugin_dir/build/admin.asset.php";

		$admin_js     = '../build/admin.js';
		$script_asset = require $script_asset_path;

		$editor_settings = wp_get_global_settings( array(), 'core/block-editor' );
		$theme_colors    = isset( $editor_settings['color']['palette']['theme'] )
			? $editor_settings['color']['palette']['theme']
			: array();

		wp_enqueue_script(
			'wpplugz-shoppable-image-pro-plugin-admin-editor',
			plugins_url( $admin_js, __FILE__ ),
			$script_asset['dependencies'],
			$script_asset['version'],
			false
		);

		wp_localize_script(
			'wpplugz-shoppable-image-pro-plugin-admin-editor',
			'WpplugzAdminData',
			array(
				'themeColors' => $theme_colors ?? array(),
			)
		);

		$admin_css = '../build/admin.css';

		wp_enqueue_style(
			'wpplugz-shoppable-image-pro-plugin-admin',
			plugins_url( $admin_css, __FILE__ ),
			array( 'wp-components' ),
			filemtime( $plugin_dir . 'build/admin.css' )
		);

		wp_dequeue_script( 'wpplugz-editor-block-script' );
	}


	/**
	 * Adds a settings link to the plugin action links.
	 *
	 * @since 1.0.0
	 *
	 * @param array $actions Existing action links.
	 * @return array Modified action links with settings link added.
	 */
	public function settings_link( $actions ): array {
		$label = esc_html__( 'Settings', 'wpplugz-shoppable-image-pro' );

		$mylinks = array(
			'<a href="' . admin_url( 'edit.php?post_type=shoppable_image&page=shoppable_image_plugin' ) . '">' . $label . '</a>',
		);

		$actions = array_merge( $actions, $mylinks );

		return $actions;
	}
}
