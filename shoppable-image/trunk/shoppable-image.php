<?php
/**
 * Plugin Name:       WPPlugz Shoppable Image
 * Description:			  Add Shoppable Images to your WooCommerce store.
 * Requires at least: 6.1
 * Requires PHP:      7.0
 * Version:           1.0.0
 * Author:            WP-Plugz, LLC
 * License:           GPL-3.0-or-later
 * License URI:			  https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       wpplugz
 *
 * @package           wpplugz-shoppable-image
 */

defined( 'ABSPATH' ) || exit;

// Include the plugin file for access to is_plugin_active() function.
if ( ! function_exists( 'is_plugin_active' ) ) {
	require_once( ABSPATH . '/wp-admin/includes/plugin.php' );
}

// Define WPPLUGZ_PLUGIN_FILE.
if ( ! defined( 'WPPLUGZ_PLUGIN_FILE' ) ) {
	define( 'WPPLUGZ_PLUGIN_FILE', __FILE__ );
}

// Include the main Shoppable Image class.
if ( ! class_exists( 'ShoppableImage', false ) ) {
	include_once dirname( WPPLUGZ_PLUGIN_FILE ) . '/class-shoppableimage.php';
}

/**
 * Check if WooCommerce is active, and deactivate the plugin if it is not.
 * Check if Shoppable Image Pro is active, and deactivate the plugin if it is.
 */
function wpplugz_check_plugin_dependency() {
	// Check if WooCommerce is active.
	$isProActive = is_plugin_active( 'shoppable-image-pro/shoppable-image.php' );

	// Check if Shoppable Image Pro is active.
	$isWooCommerceActive = is_plugin_active( 'woocommerce/woocommerce.php' );

	// Deactivate the plugin if WooCommerce is not active.
  if ( ! $isWooCommerceActive ) {
		deactivate_plugins( 'shoppable-image/shoppable-image.php' );
		
    $button = '<a href="' . esc_attr( network_admin_url( 'plugins.php' ) ) . '" rel="nofollow ugc">Return to Plugins</a>';
    wp_die( 'Shoppable Image requires WooCommerice Plugin to be active, and has therefore been deactivated!' . '<br />' . esc_html( $button ) );
  }

	// Deactivate the plugin if Shoppable Image Pro is active.
	if ( $isProActive ) {
		deactivate_plugins( 'shoppable-image/shoppable-image.php' );
		
    $button = '<a href="' . esc_attr( network_admin_url( 'plugins.php' ) ) . '" rel="nofollow ugc">Return to Plugins</a>';
    wp_die( 'Shoppable Image is not compatable with Shoppable Image Pro, and has therefore been deactivated!' . '<br />' . esc_html( $button ) );
  }
}
add_action( 'admin_init', 'wpplugz_check_plugin_dependency' );

/**
 * Initialize the Shoppable Image plugin.
 */
function wpplugz_shoppable_image_activate() {
	// Check if WooCommerce is active.
	$isProActive = is_plugin_active( 'shoppable-image-pro/shoppable-image.php' );
	// Check if Shoppable Image Pro is active.
	$isWooCommerceActive = is_plugin_active( 'woocommerce/woocommerce.php' );

	// Initialize the plugin if WooCommerce is active and Shoppable Image Pro is not active.
	if (!$isProActive && $isWooCommerceActive)
		ShoppableImage::instance()->init();
}
add_action( 'plugins_loaded', 'wpplugz_shoppable_image_activate' );

// Define shortcode function
function shoppable_image_shortcode( $atts ) {
	// Parse shortcode attributes
	$atts = shortcode_atts( array(
			'shoppable_image_post_id' => '', // Default value
	), $atts );

	// Extract attributes
	$shoppable_image_post_id = $atts['shoppable_image_post_id'];

	// If shoppable_image_post_id is not provided, return empty string
	if ( empty( $shoppable_image_post_id ) ) {
			return '';
	}

	// Retrieve post object based on the provided ID
	$shoppable_image_post = get_post( $shoppable_image_post_id );

	// If post does not exist or is not published, return empty string
	if ( ! $shoppable_image_post || $shoppable_image_post->post_status !== 'publish' ) {
			return '';
	}

	// Output HTML by including the template file
	ob_start();
	include( 'shoppable-image-template.php' );
	return ob_get_clean();
}
add_shortcode( 'shoppable_image', 'shoppable_image_shortcode' );