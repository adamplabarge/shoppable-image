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
 * 
 */

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

// The WooCommerce product has to be present, otherwise WooCommerce functions fail.
global $product;

// Setup Shoppable Image Featured Media.
$shoppable_image_media_id     = get_post_thumbnail_id( $shoppable_image_post_id );
$shoppable_image_media        = wp_get_attachment_image_src( $shoppable_image_media_id, 'full' ) ? wp_get_attachment_image_src( $shoppable_image_media_id, 'full' ) : array();
$shoppable_image_media_url    = array_key_exists(0, $shoppable_image_media) ? $shoppable_image_media[0] : '';
$shoppable_image_media_width  = array_key_exists(1, $shoppable_image_media) ? $shoppable_image_media[1] : 1;
$shoppable_image_media_height = array_key_exists(2, $shoppable_image_media) ? $shoppable_image_media[2] : 1;

// Used to force the image into landscape layout.
$shoppable_image_media_padding_bottom = ( ( $shoppable_image_media_height - $shoppable_image_media_width ) / $shoppable_image_media_width + 1 ) * 100;
?>


<div class="shpimg shpimg_id--<?php echo esc_attr( $shoppable_image_post_id ); ?>" data-shpimg-id="<?php echo esc_attr( $shoppable_image_post_id ); ?>">
		<div class="shpimg__image">
			<span class="shpimg__aspect" style="padding-bottom: <?php echo esc_attr( $shoppable_image_media_padding_bottom ); ?>%">
				<?php
					$shpble_img_id = get_post_thumbnail_id( $shoppable_image_post_id );
					$image_attributes = array(
						'id' => 'shpimg__productModalBtn-' . $shoppable_image_post_id, // Generate a dynamic ID
					);
					echo wp_get_attachment_image( $shpble_img_id, 'full', false, $image_attributes);
				?>
			</span>
	  </div>
		<div class="shpimg__dots-list"  style="padding-bottom: <?php echo esc_attr( $shoppable_image_media_padding_bottom ); ?>%">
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
						
						// Using $dot properties or falling back to get_option
						$dot_type         = property_exists( $dot, 'dot_type' ) ? 'shpimg__dot--' . $dot->dot_type : 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_global' );
						$dot_color        = property_exists( $dot, 'dot_color' ) ? 'background-color: ' . $dot->dot_color : 'background-color: ' . get_option( 'wpplugz_shoppable_image_dot_color_global' );
						$icon_type        = property_exists( $dot, 'icon_type' ) ? 'shpimg__dot--' . $dot->icon_type : 'shpimg__dot--' . get_option( 'wpplugz_shoppable_image_dot_icon_global' );
						$icon_color       = property_exists( $dot, 'icon_color' ) ? 'background-color: ' . $dot->icon_color : 'background-color: ' . get_option( 'wpplugz_shoppable_image_dot_icon_color_global' );

						// Show description.
						$show_description = property_exists( $dot, 'show_description' ) ? $dot->show_description : false;

						// Custom description.
						$description 			= property_exists( $dot, 'description' ) ? $dot->description : '';

						// Pre-hovered dot.
						$pre_hovered = property_exists( $dot, 'pre_hovered' ) ? $dot->pre_hovered : false;
						
						// If no product id for dot, skip iteration.
						if ( ! $product_id ) {
							continue;
						}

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
								class="shpimg__dot-wrap shpimg-img__dot--<?php echo esc_attr( $dot_id ); ?> <?php echo $pre_hovered ? "shpimg__dot-wrap--active" : "" ?>" 
								style="top: <?php echo esc_attr( $y_pos_calc ); ?>; left: <?php echo esc_attr( $x_pos_calc ); ?>"
							>
								<a href="" class="shpimg__dot <?php echo esc_attr( $dot_type ); ?>" style="<?php echo esc_attr( $dot_color ); ?>">
									<div class="<?php echo esc_attr( $icon_type ); ?>" style="<?php echo esc_attr( $icon_color ); ?>"></div>
								</a>
									
								<div data-xpos="<?php echo esc_attr( $x_pos ); ?>" data-ypos="<?php echo esc_attr( $y_pos ); ?>" class="shpimg__tooltip">
						
								<div class="shpimg__tooltip--content<?php echo esc_attr( $show_image_class ); ?>">
					
									<div class="shpimg__tooltip--image">
										<a class="shpimg__tooltip--link" href="<?php echo esc_url( $product_link ); ?>">
											<?php echo wp_kses_post( $image ); ?>
										</a>
									</div>
						
									<div class="shpimg__tooltip--name">
										<a class="shpimg__tooltip--link" href="<?php echo esc_attr( $product_link ); ?>">
											<?php echo esc_attr( $product_name ); ?>
										</a>
									</div>

									<div class="shopimg__tooltip--sku">
										<span><?php echo esc_attr( __('SKU:&nbsp;', 'wpplugz-shoppable-image-pro') ); ?></span>
										<span><?php echo esc_attr( $sku ); ?></span>
									</div>

									<div class="shpimg__tooltip--price">
										<?php echo wp_kses_post( $price ); ?>
									</div>

									<?php if ( $show_description ) : ?>
											<div class="shopimg__tooltip--desc">
													<?php echo $description ? esc_attr($description) : esc_html( $short_desc ); ?>
											</div>
									<?php endif; ?>

								</div>
								
								<div class="shpimg_tooltip--footer">

									<div class="shpimg__tooltip--cart">

										<?php /* Remove the add to cart form action to prevent redirect to cart page. */ ?>
										<?php add_filter( 'woocommerce_add_to_cart_form_action', function (  ) {	
													return '';
										} ); ?>
	
										<?php /* The woocommerce single add to cart template call. */ ?>
										<?php woocommerce_template_single_add_to_cart(); ?>

										<?php /* Add back the add to cart form action to prevent redirect to cart page. */ ?>
										<?php add_filter( 'woocommerce_add_to_cart_form_action', function ( $url ) {	
													return $url;
										} ); ?>
									</div>

								</div>
			
							</li>
						<?php
					}
				} // End if $dots. ?>
			</ul>
		</div>
</div>

<?php
	// Get all product ids from the dots array.

	$dots = $editor_block_attributes['dots'] ?? [];

	$product_ids = [];

	foreach ($dots as $dot) {
			if (isset($dot['product_id'])) {
					$product_ids[] = $dot['product_id'];
			}
	}

	// Apply a filter to make the Product List text filterable
	$product_list_heading = apply_filters('shpimg_product_list_heading', __('Product List', 'shoppable-image'));
?>

<div class="shpimg__modal-wrapper">
    <!-- Modal Structure -->
    <div id="<?php echo 'shpimg__productModal-' . esc_attr($shoppable_image_post_id) ?>" class="shpimg-modal">
        <div class="shpimg-modal-content">
            <span id="<?php echo 'shpimg__closeProductModal-' . esc_attr($shoppable_image_post_id) ?>" class="shpimg-modal-close">&times;</span>
            <h2><?php echo esc_html($product_list_heading); ?></h2>
            <div class="shpimg-modal-product-list">
                <?php
                // Hook to render product list inside the modal
                do_action('render_shoppable_image_product_list', $product_ids, $shoppable_image_post_id);
                ?>
            </div>
        </div>
    </div>
</div>