<?php

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

class ShoppableImageAdmin {
  public function init() {
      add_action('init', array($this, 'admin_register_settings'), 10);
      add_action('rest_api_init', array($this, 'admin_register_settings'), 10);
      add_action('admin_menu', array($this, 'admin_settings_page'), 10);
      add_action('admin_enqueue_scripts', array($this, 'admin_scripts'), 10);
      add_filter('plugin_action_links_' . plugin_basename(__FILE__), array($this, 'settings_link'), 10);
  }

  public function admin_register_settings() {
      // Settings registration logic
  }

  public function admin_settings_page() {
      // Settings page creation logic
  }

  public function admin_scripts() {
      // Enqueue admin scripts
  }

  public function settings_link($links) {
      // Logic for adding a settings link to the plugin page
  }
}
