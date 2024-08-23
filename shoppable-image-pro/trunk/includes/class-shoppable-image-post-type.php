<?php

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

class ShoppableImagePostType {
  private $post_type = 'shoppable_image';

  public function init() {
      add_action('init', array($this, 'add_post_type'));
      add_action('save_post', array($this, 'force_featured_image'));
  }

  public function add_post_type() {
      // Post type registration code
  }

  public function force_featured_image($post_id) {
      // Logic for forcing a featured image
  }
}
