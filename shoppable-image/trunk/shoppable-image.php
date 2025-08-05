<?php
/**
 * Plugin Name:       WPPlugz Shoppable Image
 * Description:       Shoppable Images for WordPress sites built with WooCommerce.
 * Requires at least: 6.4.1
 * Requires PHP:      7.4
 * Version:           1.0.9
 * Author:            WP-Plugz, LLC
 * Author URI:        https://www.shoppableimageswc.com/
 * License:           GPL-3.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       wpplugz-shoppable-image
 * Requires Plugins:  woocommerce
 *
 * @package           wpplugz-shoppable-image
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

// Include the plugin file for access to is_plugin_active() function.
if ( ! function_exists( 'is_plugin_active' ) ) {
	require_once ABSPATH . '/wp-admin/includes/plugin.php';
}

/**
 * Deactivate self with a message.
 *
 * @since 1.0.0
 * @param string $message Message to user.
 * @return void
 */
function wpplugz_deactivate_self( $message = '' ) {
	deactivate_plugins( plugin_basename( __FILE__ ) );
	if ( $message ) {
		$button   = '<a href="' . esc_attr( network_admin_url( 'plugins.php' ) ) . '" rel="nofollow ugc">Return to Plugins</a>';
		$message .= '<br />' . $button;
		wp_die( wp_kses_post( $message ) );
	}
}

/**
 * Prevent activation if pro version is active.
 * 
 * @since 1.0.0
 */
function wpplugz_pro_activation_check() {
	// Include plugin.php to use is_plugin_active()
	if ( ! function_exists( 'is_plugin_active' ) ) {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
	}

	if ( is_plugin_active( 'wpplugz-shoppable-image-pro/shoppable-image.php' ) ) {
		deactivate_plugins( plugin_basename( __FILE__ ) );
		wp_die(
			'Shoppable Image cannot be activated while the Pro version is active. Please deactivate the Pro version first.',
			'Plugin Activation Error',
			array( 'back_link' => true )
		);
	}
}
register_activation_hook( __FILE__, 'wpplugz_pro_activation_check' );


// Define WPPLUGZ_PLUGIN_FILE.
if ( ! defined( 'WPPLUGZ_PLUGIN_FILE' ) ) {
	define( 'WPPLUGZ_PLUGIN_FILE', __FILE__ );
}

// Include the main Shoppable Image class.
if ( ! class_exists( 'ShoppableImage', false ) ) {
	include_once dirname( WPPLUGZ_PLUGIN_FILE ) . '/class-shoppableimage.php';
}

/**
 * Initialize the Shoppable Image plugin.
 */
function wpplugz_shoppable_image_activate() {
	// Check if Shoppable Image Pro is active.
	$is_pro_active = is_plugin_active( 'shoppable-image-pro/shoppable-image.php' );
	
	// Check if WooCommerce is active.
	$is_woo_commerce_active = is_plugin_active( 'woocommerce/woocommerce.php' );

	// Initialize the plugin if WooCommerce is active and Shoppable Image Pro is not active.
	if ( ! $is_pro_active && $is_woo_commerce_active ) {
		ShoppableImage::instance()->init();
	}
}
add_action( 'plugins_loaded', 'wpplugz_shoppable_image_activate' );
