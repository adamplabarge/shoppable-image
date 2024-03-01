<?php
/**
 * Plugin Name:       WPPlugz Shoppable Image
 * Description:
 * Requires at least: 6.1
 * Requires PHP:      7.0
 * Version:           1.0.0
 * Author:            WP-Plugz, LLC
 * License:           GPLv2 or later
 * License URI:
 * Text Domain:       wpplugz
 *
 * @package           wpplugz-shoppable-image
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists( 'is_plugin_active' ) ) {
	require_once( ABSPATH . '/wp-admin/includes/plugin.php' );
}

if ( ! defined( 'WPPLUGZ_PLUGIN_FILE' ) ) {
	define( 'WPPLUGZ_PLUGIN_FILE', __FILE__ );
}

if ( ! class_exists( 'ShoppableImage', false ) ) {
	include_once dirname( WPPLUGZ_PLUGIN_FILE ) . '/class-shoppableimage.php';
}

/**
 * Creates the main instance of WPPlugz Shoppable-Image.
 */
function wpplugz_shoppable_image_activate() {
	$isProActive = is_plugin_active( 'shoppable-image-pro' );

	if (!$isProActive)
		ShoppableImage::instance()->init();
}
add_action( 'plugins_loaded', 'wpplugz_shoppable_image_activate' );


if ( ! function_exists('write_log')) {
	function write_log ( $log )  {
		 if ( is_array( $log ) || is_object( $log ) ) {
				error_log( print_r( $log, true ) );
		 } else {
				error_log( $log );
		 }
	}
}