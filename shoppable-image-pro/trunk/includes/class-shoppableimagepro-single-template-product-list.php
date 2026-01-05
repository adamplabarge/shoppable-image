<?php

/**
 * Shoppable Image Single Template Product List Class
 *
 * This class handles the rendering of a product list in the sidebar of a shoppable image post.
 * It retrieves product IDs from the post content and displays them with their details.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */

if (! defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

/**
 * Shoppable Image Single Template Product List Class
 *
 * This class handles the rendering of a product list in the sidebar of a shoppable image post.
 * It retrieves product IDs from the post content and displays them with their details.
 *
 * @package ShoppableImagePro
 * @since 1.0.0
 */
class ShoppableImagePro_Single_Template_Product_List
{

	/**
	 * Constructor for the Shoppable Image Single Template Product List class.
	 *
	 * Initializes the hooks to render the sidebar and product list.
	 *
	 * @since 1.0.0
	 */
	public function __construct()
	{
		// Hook into WordPress 'the_content' to append the sidebar.
		add_filter('the_content', array($this, 'render_sidebar'));

		// Hook to render the product list.
		add_action('render_shoppable_image_product_list', array($this, 'render_product_list'), 10, 2);

		// Optional hooks to customize before and after the sidebar.
		add_action('before_shoppable_image_sidebar', array($this, 'custom_wrapper_before_sidebar'), 10, 2);
		add_action('after_shoppable_image_sidebar', array($this, 'custom_wrapper_after_sidebar'), 10, 2);
	}

	/**
	 * Retrieves product IDs from the shoppable image post content.
	 *
	 * This function parses the post content to find blocks of type 'wpplugz/editor-block'
	 * and extracts product IDs from the 'dots' attribute.
	 *
	 * @param int $post_id The ID of the shoppable image post.
	 * @return array An array of product IDs found in the post content.
	 */
	public function get_product_ids($post_id)
	{
		$post_content = get_post_field('post_content', $post_id);
		$blocks       = parse_blocks($post_content);

		$product_ids = array();

		foreach ($blocks as $block) {
			if ('wpplugz/editor-block' === $block['blockName']) {
				$attributes = $block['attrs'];

				if (! empty($attributes['dots'])) {
					foreach ($attributes['dots'] as $dot) {
						if (! empty($dot['product_id'])) {
							$product_ids[] = $dot['product_id'];
						}
					}
				}
			}
		}

		// Apply filter to allow modification of product IDs.
		return apply_filters('get_shoppable_image_product_ids', $product_ids, $post_id);
	}

	/**
	 * Renders the sidebar with product information for shoppable images.
	 *
	 * This function checks if the current post is a shoppable image and retrieves
	 * the associated product IDs. It then renders a sidebar with product details.
	 *
	 * @param string $content The original post content.
	 * @return string The modified content with the sidebar appended.
	 */
	public function render_sidebar($content)
	{
		if (is_singular('shoppable_image')) { // Only display on 'shoppable_image' post type.
			$post_id = get_the_ID();

			// Get the product IDs.
			$product_ids = $this->get_product_ids($post_id);

			// Only render the sidebar if we have product IDs.
			if (! empty($product_ids)) {
				ob_start(); // Start output buffering to capture the sidebar output.

				// Hook before the sidebar, for wrapping or customization.
				do_action('before_shoppable_image_sidebar', $product_ids, $post_id);

				echo '<div class="shpimg__product-sidebar">';

				// Make the default heading text translatable.
				$default_heading = __('Shoppable Products', 'your-text-domain');
				// Allow the h3 text to be customized via a filter.
				$heading_text = apply_filters('shoppable_image_sidebar_heading', $default_heading);
				echo '<h3>' . esc_html($heading_text) . '</h3>';

				echo '<div class="shpimg__product-list">';
				// Render the product list using a custom hook.
				do_action('render_shoppable_image_product_list', $product_ids, $post_id);

				echo '</div>'; // End of the product list div.

				echo '</div>'; // End of the sidebar div.

				// Hook after the sidebar, for additional customization.
				do_action('after_shoppable_image_sidebar', $product_ids, $post_id);

				$sidebar_content = ob_get_clean(); // Capture the sidebar HTML.
				return $content . $sidebar_content; // Append sidebar after the content.
			}
		}

		return $content; // If no product IDs, return the original content.
	}

	/**
	 * Renders the product list in the sidebar.
	 *
	 * @param array $product_ids An array of WooCommerce product IDs.
	 * @param int   $post_id The ID of the shoppable image post.
	 */
	public function render_product_list($product_ids, $post_id)
	{
		if (empty($product_ids)) {
			return;
		}

		echo '<ul class="shpimg-product-list">';

		foreach ($product_ids as $product_id) {
			$product = wc_get_product($product_id);

			if (! $product) {
				continue;
			}

			$product_link  = $product->get_permalink();
			$product_title = $product->get_name();

			echo '<li class="shpimg__product" style="display:flex; align-items:center; margin-bottom:20px;">';

			// Product image (linked)
			echo '<div class="shpimg__product-image" style="margin-right:15px;">';
			echo '<a href="' . esc_url($product_link) . '">';
			echo wp_kses_post(
				$this->get_shoppable_product_image_html($product)
			);
			echo '</a>';
			echo '</div>';

			// Product details
			echo '<div class="shpimg__product-details" style="flex:1; display:flex; flex-direction:column;">';

			// Product title (linked)
			echo '<h4 class="shpimg__product-title" style="margin:0;">';
			echo '<a href="' . esc_url($product_link) . '">';
			echo esc_html($product_title);
			echo '</a>';
			echo '</h4>';

			// Short description
			if ($product->get_short_description()) {
				echo '<p class="shpimg__product-description">';
				echo wp_kses_post($product->get_short_description());
				echo '</p>';
			}

			// Price
			echo '<p class="shpimg__product-price">';
			echo wp_kses_post(wc_price($product->get_price()));
			echo '</p>';

			// Add to Cart button
			// Use WooCommerce template function to ensure AJAX compatibility
			echo '<div class="shpimg__product-add-to-cart">';
			echo apply_filters(
				'woocommerce_loop_add_to_cart_link',
				sprintf(
					'<a href="%s" data-quantity="1" class="%s" %s>%s</a>',
					esc_url($product->add_to_cart_url()),
					esc_attr(implode(' ', array_filter(array(
						'button',
						'product_type_' . $product->get_type(),
						'add_to_cart_button',
						'ajax_add_to_cart'
					)))),
					WC()->ajax_add_to_cart_params ? 'data-product_id="' . esc_attr($product_id) . '"' : '',
					esc_html($product->add_to_cart_text())
				),
				$product
			);
			echo '</div>';

			echo '</div>'; // End product details

			echo '</li>';
		}

		echo '</ul>';
	}

	/**
	 * Retrieves the shoppable product image HTML.
	 *
	 * This function checks for a custom shoppable thumbnail associated with the product's
	 * main image. If found, it returns the HTML for that thumbnail; otherwise, it falls
	 * back to the default WooCommerce product image.
	 *
	 * @param \WC_Product $product The WooCommerce product object.
	 * @param string      $size    The image size to retrieve (default is 'full').
	 * @return string The HTML for the product image.
	 */
	private function get_shoppable_product_image_html(
		\WC_Product $product,
		string $size = 'full'
	): string {

		// 1️⃣ Find the source image for this product
		// Use the same logic you used when generating the thumbnail
		$source_image_id = $this->resolve_product_image_id($product);

		// 2️⃣ Check for the generated shoppable thumbnail
		$thumb_id = $source_image_id
			? get_post_meta($source_image_id, '_wpplugz_shoppable_thumb', true)
			: false;

		// 3️⃣ Return the shoppable thumbnail if it exists
		if ($thumb_id) {
			return wp_get_attachment_image(
				$thumb_id,
				$size,
				false,
				[
					'class' => 'wpplugz-shoppable-thumb',
					'alt'   => esc_attr($product->get_name()),
				]
			);
		}

		// 4️⃣ Fallback: WooCommerce product image (featured or first gallery image)
		$default_image_id = $product->get_image_id();
		if ($default_image_id) {
			return wp_get_attachment_image(
				$default_image_id,
				$size,
				false,
				[
					'class' => 'wpplugz-default-thumb',
					'alt'   => esc_attr($product->get_name()),
				]
			);
		}

		// 5️⃣ Last resort: WooCommerce placeholder
		return $product->get_image($size);
	}

	private function resolve_product_image_id(\WC_Product $product): int
	{
		// 1. Featured image
		if ($product->get_image_id()) {
			return (int) $product->get_image_id();
		}

		// 2. Gallery image
		$gallery = $product->get_gallery_image_ids();
		if (!empty($gallery)) {
			return (int) $gallery[0];
		}

		// 3. Variation image
		if ($product->is_type('variable')) {
			foreach ($product->get_children() as $variation_id) {
				$variation = wc_get_product($variation_id);
				if ($variation && $variation->get_image_id()) {
					return (int) $variation->get_image_id();
				}
			}
		}

		// 4. Content images (blocks or classic)
		$blocks = parse_blocks($product->get_description());
		foreach ($blocks as $block) {
			if ($block['blockName'] === 'core/image' && !empty($block['attrs']['id'])) {
				return (int) $block['attrs']['id'];
			}
		}

		// Classic editor fallback
		if (preg_match('/<img[^>]+wp-image-([0-9]+)/i', $product->get_description(), $matches)) {
			return (int) $matches[1];
		}

		return 0; // no image
	}


	/**
	 * Optional custom wrapper before the sidebar.
	 *
	 * This function allows you to add a custom wrapper around the sidebar content.
	 * You can use this to add additional styling or structure to the sidebar.
	 *
	 * @since 1.0.0
	 *
	 * @param array $product_ids An array of product IDs associated with the shoppable image.
	 * @param int   $post_id The ID of the shoppable image post.
	 * @return void
	 */
	public function custom_wrapper_before_sidebar($product_ids, $post_id)
	{
		echo '<div class="shpimg__sidebar-wrapper">';
	}

	/**
	 * Optional custom wrapper after the sidebar.
	 *
	 * This function allows you to close the custom wrapper around the sidebar content.
	 * You can use this to maintain consistent structure in your theme.
	 *
	 * @since 1.0.0
	 *
	 * @param array $product_ids An array of product IDs associated with the shoppable image.
	 * @param int   $post_id The ID of the shoppable image post.
	 * @return void
	 */
	public function custom_wrapper_after_sidebar($product_ids, $post_id)
	{
		echo '</div>'; // Close the custom wrapper.
	}
}
