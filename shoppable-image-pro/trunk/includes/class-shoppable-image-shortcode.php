<?php

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageShortcode
{
	protected $block;

	// Accepting ShoppableImageBlocks instance in the constructor
	public function __construct($block_instance)
	{
		$this->block = $block_instance;

		add_shortcode('wpplugz-shoppable-image-pro', array($this, 'shoppable_image_shortcode'));
	}

	public function shoppable_image_shortcode($atts)
	{
		$atts = shortcode_atts(
			array(
				'id' => null,
			),
			$atts,
			'wpplugz-shoppable-image-pro'
		);

		$shoppable_image_post_id = $atts['id'];

		if (!empty($shoppable_image_post_id)) {
			// Accessing the blocks methods through the $this->blocks instance.
			$blocks = $this->block->get_shoppable_image_post_blocks($shoppable_image_post_id);

			// Use the new helper function.
			return $this->block->render_shoppable_image($blocks);
		}

		return '';
	}
}
