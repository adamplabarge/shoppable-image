<?php
/**
 * Template Name: Shoppable Image
 *
 * @package shoppable-image
 */

global $product;

$shoppableImageMedia = wp_get_attachment_image_src( get_post_thumbnail_id( $shoppableImagePostId ), 'full' );
$shoppableImageMediaUrl = $shoppableImageMedia[0];
write_log(get_post_thumbnail_id( $shoppableImagePostId ));
$mediaWidth = $shoppableImageMedia[1];
$mediaHeight = $shoppableImageMedia[2];
$mediaPaddingBottom = (($mediaHeight - $mediaWidth) / $mediaWidth + 1) * 100;
?>
<style>
.shpimg__dot--icon {
  /* The hex code should be set by dynamic var based on user's color picker selection. */
  background-color: #555555; 
}
</style>

<div>
	<div>
		<div class="shpimg shpimgID--<?php echo 'replace with featured_media_id'; ?>" data-shpimg="">
			<a class="shpimg__image" href="#image-page">
				<span class="shpimg__aspect" style="padding-bottom: <?php echo $mediaPaddingBottom; ?>%">
					<?php
						$shpble_img_id = get_post_thumbnail_id( $shoppableImagePostId );
						echo wp_get_attachment_image($shpble_img_id, 'full'); 
					?>
				</span>
			</a>
			<div class="shpimg__dots-list"  style="padding-bottom: <?php echo $mediaPaddingBottom; ?>%">
				<ul>
					<?php

          $dots = array_key_exists('dots', $block_attributes) ? $block_attributes['dots'] : null;
          
          if ($dots) {
            
            foreach($dots as $key => $d) {
              $dot = (object) $d;
              $id = property_exists($dot, 'id') ? $dot->id : null;
              $product_id = property_exists($dot, 'productId') ? $dot->productId : null;
              $xPos = property_exists($dot, 'x') ? floatval($dot->x) * 100 : 0;
              $yPos = property_exists($dot, 'y') ? floatval($dot->y) * 100 : 0;
              $showImage = property_exists($dot, 'showImage') ? $dot->showImage : true;
              $showDescription = property_exists($dot, 'showImage') ? $dot->showDescription : false;
              $showSku = property_exists($dot, 'showImage') ? $dot->showSku : false;
              $showDescription = true;
              $showSku = true;
              $showImage = true;
              $dotType = 'shpimg__dot--'.get_option('wpplugz_shoppable_image_dot_global');
              $dotClr = 'background-color: '.get_option('wpplugz_shoppable_image_dot_color_global');
              $iconType = 'shpimg__dot--'.get_option('wpplugz_shoppable_image_dot_icon_global');
              $iconClr = 'background-color: '.get_option('wpplugz_shoppable_image_dot_icon_color_global');
              //$diTypeVars = 'shpimg__dot--'.$dotType.' shpimg__dot--'.$iconType;
              //$diClrVars = 'background-color: '.$dotClr;
              
              // if no product id, skip iteration
              if (!$product_id) {
                continue;
              }
              
              // WooCommerce product              
              $product = wc_get_product( $product_id );

              // Use product name
              $product_name = $product->get_name();
              
              //* PRO ONLY - IMAGE SHOWS BY DEFAULT IN FREE
              // Image
              // set class
              $showImageClass = ' shpimg__tooltip--no-image';
              if ($showImage) {
                $showImageClass = ' shpimg__tooltip--show-image';
              }

              // Get SKU
              $product_sku = $product->get_sku();

              // Get permalink    
              $permalink = get_permalink($product_id);

              // Get price
              $price = $product->get_price_html();

              // Get image
              $image = $product->get_image('woocommerce_single');

              //* PRO ONLY
              // Get short description
              $short_desc = $product->get_short_description();

              //* PRO ONLY
              // Check if on sale
              $sale = false;
              if ( $product->is_on_sale() )  {
                $sale = true;
              }

              //* PRO ONLY
              // Rating
              $rating_count = $product->get_rating_count();
              $review_count = $product->get_review_count();
              $average = $product->get_average_rating();

              // Reposition Dot by -1rem to center 2rem diamter dot on xy
              $yPosCalc = 'calc('.$yPos.'% - 1rem)';
              $xPosCalc = 'calc('.$xPos.'% - 1rem)';

              // Product Link
              $product_link = get_permalink( $product_id );

              ?>

                <li class="shpimg__dot-wrap shpble-img__dot--<?php echo $id; ?>" style="top: <?php echo $yPosCalc; ?>; left: <?php echo $xPosCalc; ?>">
                  <a href="" class="shpimg__dot <?php echo $dotType; ?>" style="<?php echo $dotClr; ?>">
                    <div class="<?php echo $iconType; ?>" style="<?php echo $iconClr; ?>"></div>
                  </a>
                  <div data-xpos="<?php echo $xPos; ?>" data-ypos="<?php echo $yPos; ?>" class="shpimg__tooltip">
                    
                  
                      <!--<a class="shpimg__tooltip--link" href="<?php echo $product_link; ?>">--> <!-- link to product page -->
                      
                        <?php
                        //* PRO ONLY
                        // Sale
/*                         if ( $sale ) {
                            echo '<div class="shpimg__sale">On Sale</div>';
                        } */

                        // Open shpimg__tooltip--content
                        ?>

                        <div class="shpimg__tooltip--content<?php echo $showImageClass; ?>">

                          <?php
                          // Image
                          if ( $showImage ) {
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
                          if ( $rating_count > 0 ){
                              ?>
                              <!--<div class="shpimg__tooltip--rating"><?php echo wc_get_rating_html( $average, $rating_count ); ?></div>-->
                              <?php
                          }

                          // SKU
                          if ($showSku && $product_sku) {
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
                        if ($showDescription) {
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
      ShoppableImage.init();
    })
  })(jQuery)
</script>