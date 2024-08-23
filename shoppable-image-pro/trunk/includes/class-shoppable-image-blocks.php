<?php

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

class ShoppableImageBlocks {
  public function init() {
      add_action('init', array($this, 'block_init'));
      add_action('enqueue_block_assets', array($this, 'block_assets'));
      add_filter('allowed_block_types_all', array($this, 'remove_blocks_type'), 25, 2);
  }

  public function block_init() {
      // Block registration code
  }

  public function block_assets() {
      // Asset enqueueing code
  }

  public function remove_blocks_type() {
      // Logic for removing block types from the admin
  }
}
