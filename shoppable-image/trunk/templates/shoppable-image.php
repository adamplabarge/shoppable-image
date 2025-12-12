<?php
/**
 * Template Name: Shoppable Image
 *
 * @since 1.0.0
 *
 * @package shoppable-image
 *
 * @param num $shoppable_image_post_id  Selected Shoppable Image Post Id.
 * @param object $shoppable_image_post  Selected Shoppable Image post.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}



// The WooCommerce product has to be present, otherwise WooCommerce functions fail.
global $product;

// Setup Shoppable Image Featured Media.
$shoppable_image_media_id     = get_post_thumbnail_id( $shoppable_image_post_id );
$shoppable_image_media        = wp_get_attachment_image_src( $shoppable_image_media_id, 'full' ) ? wp_get_attachment_image_src( $shoppable_image_media_id, 'full' ) : array();
$shoppable_image_media_url    = array_key_exists( 0, $shoppable_image_media ) ? $shoppable_image_media[0] : '';
$shoppable_image_media_width  = array_key_exists( 1, $shoppable_image_media ) ? $shoppable_image_media[1] : 1;
$shoppable_image_media_height = array_key_exists( 2, $shoppable_image_media ) ? $shoppable_image_media[2] : 1;

// Used to force the image into landscape layout.
$shoppable_image_media_padding_bottom = ( ( $shoppable_image_media_height - $shoppable_image_media_width ) / $shoppable_image_media_width + 1 ) * 100;

?>


<div class="shpimg shpimg_id--<?php echo esc_attr( $shoppable_image_post_id ); ?>" data-shpimg="">
	<div class="shpimg__wrapper">
		<span class="shpimg__aspect shpimg__image" style="padding-bottom: <?php echo esc_attr( $shoppable_image_media_padding_bottom ); ?>%">
			<?php
			$shpimg_img_id = get_post_thumbnail_id( $shoppable_image_post_id );
			echo wp_get_attachment_image( $shpimg_img_id, 'full' );
			?>
		</span>
		<div class="shpimg__aspect shpimg__dots-list" style="padding-bottom: <?php echo esc_attr( $shoppable_image_media_padding_bottom ); ?>%">
			<ul>
				<?php
				// Get dots array to process in loop.
				$dots = array_key_exists( 'dots', $editor_block_attributes ) ? $editor_block_attributes['dots'] : null;

				if ( $dots ) {

					foreach ( $dots as $key => $d ) {
						$dot              = (object) $d;
						$dot_id           = property_exists( $dot, 'id' ) ? $dot->id : null;
						$product_id       = property_exists( $dot, 'product_id' ) ? $dot->product_id : null;
						$x_pos            = property_exists( $dot, 'x' ) ? floatval( $dot->x ) * 100 : 0;
						$y_pos            = property_exists( $dot, 'y' ) ? floatval( $dot->y ) * 100 : 0;
						$show_description = property_exists( $dot, 'show_description' ) ? $dot->show_description : false;

						// If no product id for dot, skip iteration.
						if ( ! $product_id ) {
							continue;
						}

						$dot_type  = 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_global' );
						$icon_type = 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_icon_global' );

						$dot_color  = get_option( 'wpplugz_shoppable_image_dot_color_global' );
						$icon_color = get_option( 'wpplugz_shoppable_image_dot_icon_color_global' );

						// Used to add a border to the dot that matches the icon color, but apply custom alpha channel.
						$icon_color_no_alpha = '#' . substr( ltrim( $icon_color, '#' ), 0, 6 );

						// Dot background color inline CSS with inline var.
						$dot_bg_color_css = 'background-color: ' . $dot_color . '; --dot-color: ' . $dot_color . ';';
						// Dot border inline CSS with inline var.
						$dot_border_css = 'border: 2px solid color-mix(in srgb, ' . $icon_color_no_alpha . ' 50%, transparent); --icon_color_no_alpha: ' . $icon_color_no_alpha . ';';
						// Combined dot inline CSS.
						$dot_style_css = $dot_bg_color_css . ' ' . $dot_border_css;

						// Icon color inline CSS.
						$icon_style_css = 'background-color: ' . $icon_color . ';';

						$show_image = get_option( 'wpplugz_shoppable_image_show_product_image_global' );

						// WooCommerce product.
						$product = wc_get_product( $product_id );

						// Use product name.
						$product_name = $product->get_name();

						// Get product image.
						$image = $product->get_image( 'woocommerce_single' );

						// Set class name for product image.
						$show_image_class = $image ? ' shpimg__tooltip--show-image' : ' shpimg__tooltip--no-image';

						// Get product link.
						$product_link = get_permalink( $product_id );

						// Get product price.
						$price = $product->get_price_html();

						// Get product description.
						$short_desc = $product->get_short_description();

						// Get product sku.
						$sku = $product->get_sku();

						// Reposition dot by -1rem to center 2rem diamter dot on x and y.
						$y_pos_calc = 'calc(' . $y_pos . '% - 1rem)';
						$x_pos_calc = 'calc(' . $x_pos . '% - 1rem)';

						?>
						<li
							class="shpimg__dot-wrap shpimg__dot--<?php echo esc_attr( $dot_id ); ?>"
							style="top: <?php echo esc_attr( $y_pos_calc ); ?>; left: <?php echo esc_attr( $x_pos_calc ); ?>"
						>
							<a href="" class="shpimg__dot <?php echo esc_attr( $dot_type ); ?>" style="<?php echo esc_attr( $dot_style_css ); ?>">
								<div class="shpimg__dot--icon <?php echo esc_attr( $icon_type ); ?>" style="<?php echo esc_attr( $icon_style_css ); ?>"></div>
							</a>
							<div data-xpos="<?php echo esc_attr( $x_pos ); ?>" data-ypos="<?php echo esc_attr( $y_pos ); ?>" class="shpimg__tooltip woocommerce">
								<div class="shpimg__tooltip--content<?php echo esc_attr( $show_image_class ); ?>">
									<div class="shpimg__tooltip--content-grid">
										<div class="shpimg__tooltip--content-header-grid">
											<?php if ( $show_image ) : ?>
												<div class="shpimg__tooltip--image">
													<a class="shpimg__tooltip--link" href="<?php echo esc_url( $product_link ); ?>">
														<?php echo wp_kses_post( $image ); ?>
													</a>
												</div>
											<?php endif; ?>
											<div class="shpimg__tooltip--content-data-grid">
												<div class="shpimg__tooltip--name">
													<a class="shpimg__tooltip--link" href="<?php echo esc_attr( $product_link ); ?>">
														<?php echo esc_attr( $product_name ); ?>
													</a>
												</div>
												
												<?php if ( $sku ) : ?>
													<div class="shpimg__tooltip--sku">
														<span><?php echo esc_attr( __( 'SKU:&nbsp;', 'wpplugz-shoppable-image' ) ); ?></span>
														<span><?php echo esc_attr( $sku ); ?></span>
													</div>
												<?php endif; ?>

												<div class="shpimg__tooltip--price">
													<?php echo wp_kses_post( $price ); ?>
												</div>

											</div>
										</div>
										<div class="shpimg__tooltip--description">
											<?php echo wp_kses_post( $short_desc ); ?>
										</div>
									</div>
								</div>
								<div class="shpimg_tooltip--footer do-quantity-buttons">
									<div class="shpimg__tooltip--cart">

										<?php /* Remove the add to cart form action to prevent redirect to cart page. */ ?>
										<?php
										add_filter(
											'woocommerce_add_to_cart_form_action',
											function () {
												return '';
											}
										);
										?>

										<?php /* The woocommerce single add to cart template call. */ ?>
										<?php woocommerce_template_single_add_to_cart(); ?>

										<?php /* Add back the add to cart form action to prevent redirect to cart page. */ ?>
										<?php
										add_filter(
											'woocommerce_add_to_cart_form_action',
											function ( $url ) {
												return $url;
											}
										);
										?>
									</div>
								</div>
							</div>
						</li>
						<?php
					}
				} // End if $dots.
				?>
			</ul>
		</div>
	</div>
</div>
