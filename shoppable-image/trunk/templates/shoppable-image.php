<?php
/**
 * Template Name: Shoppable Image
 *
 * @package shoppable-image
 */

global $product;
$shoppable_image_post_id              = $attributes['shoppable_image_post_id'];
$shoppable_image_media_id             = get_post_thumbnail_id( $shoppable_image_post_id );
$shoppable_image_media                = wp_get_attachment_image_src( $shoppable_image_media_id, 'full' );
$shoppable_image_media_url            = $shoppable_image_media[0] || '';
$shoppable_image_media_width          = $shoppable_image_media[1] || 1;
$shoppable_image_media_height         = $shoppable_image_media[2] || 1;
$shoppable_image_media_padding_bottom = ( ( $shoppable_image_media_height - $shoppable_image_media_width ) / $shoppable_image_media_width + 1 ) * 100;

?>
<style>
.shpimg__dot--icon {
  /* The hex code should be set by dynamic var based on user's color picker selection. */
  background-color: #555555; 
}
</style>

<div>
	<div>
		<div class="shpimg shpimg_id--<?php echo $shoppable_image_media_id; ?>" data-shpimg="">
			<div class="shpimg__image">
				<span class="shpimg__aspect" style="padding-bottom: <?php echo $shoppable_image_media_padding_bottom; ?>%">
					<?php
						$shpble_img_id = get_post_thumbnail_id( $shoppable_image_post_id );
						echo wp_get_attachment_image( $shpble_img_id, 'full' );
					?>
				</span>
	  </div>
			<div class="shpimg__dots-list"  style="padding-bottom: <?php echo $shoppable_image_media_padding_bottom; ?>%">
				<ul>
					<?php

					$dots = array_key_exists( 'dots', $block_attributes ) ? $block_attributes['dots'] : null;

					if ( $dots ) {

						foreach ( $dots as $key => $d ) {
							$dot              = (object) $d;
							$id               = property_exists( $dot, 'id' ) ? $dot->id : null;
							$product_id       = property_exists( $dot, 'productId' ) ? $dot->productId : null;
							$x_pos            = property_exists( $dot, 'x' ) ? floatval( $dot->x ) * 100 : 0;
							$y_pos            = property_exists( $dot, 'y' ) ? floatval( $dot->y ) * 100 : 0;
							$show_image       = property_exists( $dot, 'show_image' ) ? $dot->show_image : true;
							$show_description = property_exists( $dot, 'show_description' ) ? $dot->show_description : false;
							$show_sku         = property_exists( $dot, 'show_sku' ) ? $dot->show_sku : false;
							$dot_type         = 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_global' );
							$dot_color        = 'background-color: ' . get_option( 'wpplugz_shoppable_image_dot_color_global' );
							$icon_type        = 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_icon_global' );
							$icon_color       = 'background-color: ' . get_option( 'wpplugz_shoppable_image_dot_icon_color_global' );

							// if no product id, skip iteration
							if ( ! $product_id ) {
									  continue;
							}

							// WooCommerce product
							$product = wc_get_product( $product_id );

							// Use product name
							$product_name = $product->get_name();

							// * PRO ONLY - IMAGE SHOWS BY DEFAULT IN FREE
							// Image
							// set class
							$show_image_class = ' shpimg__tooltip--no-image';
							if ( $show_image ) {
								  $show_image_class = ' shpimg__tooltip--show-image';
							}

							// Get SKU
							$product_sku = $product->get_sku();

							// Get permalink
							$permalink = get_permalink( $product_id );

							// Get price
							$price = $product->get_price_html();

							// Get image
							$image = $product->get_image( 'woocommerce_single' );

							// * PRO ONLY
							// Get short description
							$short_desc = $product->get_short_description();

							// * PRO ONLY
							// Check if on sale
							$sale = false;
							if ( $product->is_on_sale() ) {
										$sale = true;
							}

							// * PRO ONLY
							// Rating
							$rating_count = $product->get_rating_count();
							$review_count = $product->get_review_count();
							$average      = $product->get_average_rating();

							// Reposition Dot by -1rem to center 2rem diamter dot on xy
							$y_pos_calc = 'calc(' . $y_pos . '% - 1rem)';
							$x_pos_calc = 'calc(' . $x_pos . '% - 1rem)';

							// Product Link
							$product_link = get_permalink( $product_id );

							?>

				<li class="shpimg__dot-wrap shpble-img__dot--<?php echo $id; ?>" style="top: <?php echo $y_pos_calc; ?>; left: <?php echo $x_pos_calc; ?>">
				  <a href="" class="shpimg__dot <?php echo $dot_type; ?>" style="<?php echo $dot_color; ?>">
					<div class="<?php echo $icon_type; ?>" style="<?php echo $icon_color; ?>"></div>
				  </a>
				  <div data-xpos="<?php echo $x_pos; ?>" data-ypos="<?php echo $y_pos; ?>" class="shpimg__tooltip">
					
				   
					  <!--<a class="shpimg__tooltip--link" href="<?php echo $product_link; ?>">--> <!-- link to product page -->
					   
							<?php
							// * PRO ONLY
							// Sale
							/*
													 if ( $sale ) {
							echo '<div class="shpimg__sale">On Sale</div>';
							} */

							// Open shpimg__tooltip--content
							?>

						<div class="shpimg__tooltip--content<?php echo $show_image_class; ?>">

							<?php
							// Image
							if ( $show_image ) {
								?>
							  <div class="shpimg__tooltip--image">
								<a class="shpimg__tooltip--link" href="<?php echo $product_link; ?>">
								  <?php echo $image; ?>
								</a>
							  </div>
								<?php
							}

							// Product Name
							?>
						   <div class="shpimg__tooltip--name">
							<a class="shpimg__tooltip--link" href="<?php echo $product_link; ?>">
							  <?php echo $product_name; ?>
							</a>
						  </div>
							<?php

							// Rating - TODO -- adding this will affect the grid css on shpimg__tooltip--content
							if ( $rating_count > 0 ) {
								?>
							  <!--<div class="shpimg__tooltip--rating"><?php echo wc_get_rating_html( $average, $rating_count ); ?></div>-->
								<?php
							}

							// SKU
							if ( $show_sku && $product_sku ) {
								?>
							  <div class="shpimg__tooltip--sku">SKU: <?php echo $product_sku; ?></div>
								<?php
							}
							// Brand - TODO
							?>
						  <div class="shpimg__tooltip--price"><?php echo $price; ?></div>

							<?php // Close shpimg__tooltip--content ?>
						</div>

					  <!--</a>-->

							<?php
							if ( $show_description ) {
								?>
							<div class="shpimg__tooltip--description"><?php echo $short_desc; ?></div>
								<?php
							}
							?>
					  <div class="shpimg__tooltip--cart"><?php woocommerce_template_single_add_to_cart(); ?></div>
				  </div>
				</li>
							<?php
						}
					}
					?>
				</ul>
			</div>
		</div>
	</div>
</div>
<script>
  (function ($) {
	$(document).ready(function () {
	  WPPlugzShoppableImage.init();
	})
  })(jQuery)
</script>
