<?php

/**
 * Plugin Name:       WPPlugz Shoppable Image Pro
 * Description:           Add Shoppable Images Pro to your WooCommerce store.
 * Requires at least: 6.4.1
 * Requires PHP:      7.4
 * Version:           1.0.2
 * Author:            WP-Plugz, LLC
 * Author URI:        https://www.shoppableimageswc.com/
 * License:           GPL-3.0-or-later
 * License URI:           https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       wpplugz-shoppable-image-pro
 * Requires Plugins:  woocommerce
 *
 * @package           wpplugz-shoppable-image-pro
 */

if (! defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

/**
 * Prevent activation if free version is active.
 * 
 * @since 1.0.0
 */
function wpplugz_pro_activation_check() {
	// Include plugin.php to use is_plugin_active()
	if ( ! function_exists( 'is_plugin_active' ) ) {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
	}

	if ( is_plugin_active( 'wpplugz-shoppable-image/shoppable-image.php' ) ) {
		deactivate_plugins( plugin_basename( __FILE__ ) );
		wp_die(
			'Shoppable Image Pro cannot be activated while the Free version is active. Please deactivate the Free version first.',
			'Plugin Activation Error',
			array( 'back_link' => true )
		);
	}
}
register_activation_hook( __FILE__, 'wpplugz_pro_activation_check' );


// Define WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_FILE.
if (! defined('WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_FILE')) {
	define('WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_FILE', __FILE__);
}

// Define WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR.
if (! defined('WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR')) {
	define('WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR', plugin_dir_path(WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_FILE));
}

// Include the main Shoppable Image class.
if (! class_exists('ShoppableImagePro', false)) {
	include_once WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/class-shoppableimagepro.php';
}

if (! function_exists('wsip_fs')) {
	/**
	 * Create a helper function for easy SDK access.
	 */
	function wsip_fs()
	{
		global $wsip_fs;

		if (! isset($wsip_fs)) {
			// Include Freemius SDK.
			require_once dirname(__FILE__) . '/freemius/start.php';

			$wsip_fs = fs_dynamic_init(
				array(
					'id'              => '17529',
					'slug'            => 'wpplugz-shoppable-image-pro',
					'premium_slug'    => 'wpplugz-shoppable-image-pro',
					'type'            => 'plugin',
					'public_key'      => 'pk_24d82fdcf4a7541bfd9392662d18f',
					'is_premium'      => true,
					'is_premium_only' => true,
					'has_addons'      => false,
					'has_paid_plans'  => true,
					'menu'            => array(
						'first-path' => 'edit.php?post_type=shoppable_image&page=shoppable_image_plugin',
						'support'    => false,
					),
				)
			);
		}

		return $wsip_fs;
	}

	// Init Freemius.
	wsip_fs();
	// Signal that SDK was initiated.
	do_action('wsip_fs_loaded');
}

/**
 * Initialize the Shoppable Image plugin.
 */
function wpplugz_shoppable_image_activate_pro()
{
	// Check if Shoppable Image Pro is active.
	$is_free_active = is_plugin_active('shoppable-image/shoppable-image.php');

	// Check if WooCommerce is active.
	$is_woocommerce_active = is_plugin_active('woocommerce/woocommerce.php');

	// Initialize the plugin if WooCommerce is active and Shoppable Image Pro is not active.
	if (! $is_free_active && $is_woocommerce_active) {

		// Initialize the Shoppable Image Pro class.
		ShoppableImagePro::instance();
	}
}
add_action('plugins_loaded', 'wpplugz_shoppable_image_activate_pro');
