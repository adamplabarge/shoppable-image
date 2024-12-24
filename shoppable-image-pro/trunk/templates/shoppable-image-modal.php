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