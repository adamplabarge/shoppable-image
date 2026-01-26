<?php
/**
 * Plugin Name:       WPPlugz Shoppable Image
 * Description:       Shoppable Images for WordPress sites built with WooCommerce.
 * Requires at least: 6.4.1
 * Requires PHP:      7.4
 * Version:           1.0.11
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

/**
 * Deactivate self with a message.
 *
 * @since 1.0.0
 * @param string $message Optional message to display upon deactivation.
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
 * Check if WooCommerce is active and Shoppable Image Pro is not active.
 * If WooCommerce is not active, deactivate the plugin.
 * If Shoppable Image Pro is active, deactivate the plugin.
 *
 * @since 1.0.0
 * @return void
 */
function wpplugz_check_plugin_dependency() {
	// Check if WooCommerce is active.
	$is_pro_active = is_plugin_active( 'wpplugz-shoppable-image-pro/shoppable-image.php' );

	// Check if Shoppable Image Pro is active.
	$is_woo_commerce_active = is_plugin_active( 'woocommerce/woocommerce.php' );

	// Deactivate the plugin if WooCommerce is not active.
	if ( ! $is_woo_commerce_active ) {
		// Deactivate this the plugin.
		wpplugz_deactivate_self( 'Shoppable Image requires WooCommerce Plugin to be active, and has therefore been deactivated!' );
	}

	// Deactivate the plugin if Shoppable Image Pro is active.
	if ( $is_pro_active ) {
		// Deactivate this the plugin.
		wpplugz_deactivate_self( 'Shoppable Image is not compatable with Shoppable Image Pro, and has therefore been deactivated!' );
	}
}
add_action( 'admin_init', 'wpplugz_check_plugin_dependency' );


// Include the plugin file for access to is_plugin_active() function.
if ( ! function_exists( 'is_plugin_active' ) ) {
	require_once ABSPATH . '/wp-admin/includes/plugin.php';
}

// Define WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_FILE.
if ( ! defined( 'WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_FILE' ) ) {
	define( 'WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_FILE', __FILE__ );
}

// Define WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_DIR.
if (! defined('WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_DIR')) {
	define('WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_DIR', plugin_dir_path(WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_FILE));
}

// Include the main Shoppable Image class.
if ( ! class_exists( 'ShoppableImage', false ) ) {
	include_once WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_DIR . '/class-shoppableimage.php';
}

// Include the conflict manager class.
if (! class_exists('ShoppableImage_Conflict_Manager', false)) {
	include_once WPPLUGZ_SHOPPABLE_IMAGE_PLUGIN_DIR . '/class-shoppableimage-conflict-manager.php';
	new ShoppableImage_Conflict_Manager( __FILE__ );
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
