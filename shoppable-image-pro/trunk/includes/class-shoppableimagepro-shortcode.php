<?php
/**
 * Shoppable Image Shortcode Class
 *
 * This class handles the shortcode functionality for shoppable images in WooCommerce.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Shortcode Class
 *
 * This class handles the shortcode functionality for shoppable images in WooCommerce.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */
class ShoppableImagePro_Shortcode {

	/**
	 * The instance of the ShoppableImageBlocks class.
	 *
	 * @var ShoppableImageBlocks
	 */
	protected $block;

	/**
	 * Constructor for the ShoppableImageShortcode class.
	 *
	 * Initializes the shortcode and sets up the necessary hooks.
	 *
	 * @param ShoppableImageBlocks $block_instance The instance of the ShoppableImageBlocks class.
	 */
	public function __construct( $block_instance ) {
		$this->block = $block_instance;

		add_shortcode( 'wpplugz-shoppable-image-pro', array( $this, 'shoppable_image_shortcode' ) );
	}

	/**
	 * Renders the shoppable image shortcode.
	 *
	 * This function retrieves the shoppable image post ID from the shortcode attributes,
	 * fetches the associated blocks, and renders the shoppable image.
	 *
	 * @param array $atts The shortcode attributes.
	 * @return string The rendered shoppable image HTML.
	 */
	public function shoppable_image_shortcode( $atts ) {
		$atts = shortcode_atts(
			array(
				'id' => null,
			),
			$atts,
			'wpplugz-shoppable-image-pro'
		);

		$shoppable_image_post_id = $atts['id'];

		if ( ! empty( $shoppable_image_post_id ) ) {
			// Accessing the blocks methods through the $this->blocks instance.
			$blocks = $this->block->get_shoppable_image_post_blocks( $shoppable_image_post_id );

			// Use the new helper function.
			return $this->block->render_shoppable_image( $blocks );
		}

		return '';
	}
}
