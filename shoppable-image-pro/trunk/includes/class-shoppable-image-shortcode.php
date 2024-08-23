<?php

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

class ShoppableImageShortcode {
  public function init() {
      add_shortcode('wpplugz-shoppable-image-pro', array($this, 'shoppable_image_shortcode'));
  }

  public function shoppable_image_shortcode($atts) {
      // Shortcode rendering logic
  }
}
