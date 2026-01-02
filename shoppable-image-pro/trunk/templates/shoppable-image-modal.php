<?php
	/**
	 * Template for displaying the shoppable image modal.
	 *
	 * This template is used to render the modal that displays products associated with a shoppable image.
	 *
	 * @package Shoppable_Image
	 */

	$dots = $editor_block_attributes['dots'] ?? array();

	$product_ids = array();

foreach ( $dots as $dot ) {
	if ( isset( $dot['product_id'] ) ) {
			$product_ids[] = $dot['product_id'];
	}
}

	/**
	 * Filter the Product List heading.
	 * This allows customization of the heading text displayed in the modal.
	 *
	 * @param string $product_list_heading The default heading text.
	 * @return string The modified heading text.
	 * @example apply_filters( 'shpimg_product_list_heading', __( 'Available Products', 'shoppable-image' ) );
	 * @since 1.0.0
	 */
	$product_list_heading = apply_filters( 'shpimg_product_list_heading', __( 'Product List', 'shoppable-image' ) );

	$modal_classes = apply_filters(
		'shpimg_modal_classes',
		'shpimg__modal'
	);
?>

<div class="shpimg__modal--<?php echo esc_attr( $shoppable_image_post_id ); ?>">
	<div id="<?php echo 'shpimg__productModal--' . esc_attr( $shoppable_image_post_id ); ?>" class="<?php echo esc_attr( $modal_classes ); ?>" style="display:none;">
		<div class="shpimg__modal-body">
			<div class="shpimg__modal-header">
				<h2><?php echo esc_html( $product_list_heading ); ?></h2>
				<span class="shpimg__modal-close">&times;</span>
			</div>
			<div class="shpimg__modal-content">
				<div class="shpimg__img-clone--<?php echo esc_attr( $shoppable_image_post_id ); ?>"></div>
				<div class="shpimg__modal-product-list">
					<?php
						/**
						 * Render the product list for the shoppable image.
						 * This action allows for custom rendering of the product list.
						 *
						 * @param array $product_ids Array of product IDs associated with the shoppable image.
						 * @param int $shoppable_image_post_id The ID of the shoppable image post
						 * @since 1.0.0
						 */
						do_action( 'render_shoppable_image_product_list', $product_ids, $shoppable_image_post_id );
					?>
				</div>
			</div>
		</div>
	</div>
</div>
