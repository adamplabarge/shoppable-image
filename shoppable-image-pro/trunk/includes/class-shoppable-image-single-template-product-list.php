<?php
if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageSingleTemplateProductList
{

    public function __construct()
    {
        // Hook into WordPress 'the_content' to append the sidebar
        add_filter('the_content', [$this, 'render_sidebar']);

        // Hook to render the product list
        add_action('render_shoppable_image_product_list', [$this, 'render_product_list'], 10, 2);

        // Optional hooks to customize before and after the sidebar
        add_action('before_shoppable_image_sidebar', [$this, 'custom_wrapper_before_sidebar'], 10, 2);
        add_action('after_shoppable_image_sidebar', [$this, 'custom_wrapper_after_sidebar'], 10, 2);
    }

    // Function to get product IDs from the content
    public function get_product_ids($post_id)
    {
        $post_content = get_post_field('post_content', $post_id);
        $blocks = parse_blocks($post_content);

        $product_ids = [];

        foreach ($blocks as $block) {
            if ($block['blockName'] === 'wpplugz/editor-block') {
                $attributes = $block['attrs'];

                if (!empty($attributes['dots'])) {
                    foreach ($attributes['dots'] as $dot) {
                        if (!empty($dot['product_id'])) {
                            $product_ids[] = $dot['product_id'];
                        }
                    }
                }
            }
        }

        // Apply filter to allow modification of product IDs
        return apply_filters('get_shoppable_image_product_ids', $product_ids, $post_id);
    }

    // Main function to render the sidebar and append it to the content
    public function render_sidebar($content)
    {
        if (is_singular('shoppable_image')) { // Only display on 'shoppable_image' post type
            $post_id = get_the_ID();

            // Get the product IDs
            $product_ids = $this->get_product_ids($post_id);

            // Only render the sidebar if we have product IDs
            if (!empty($product_ids)) {
                ob_start(); // Start output buffering to capture the sidebar output

                // Hook before the sidebar, for wrapping or customization
                do_action('before_shoppable_image_sidebar', $product_ids, $post_id);

                echo '<div class="shoppable-image-sidebar">';
                echo '<h3>Shoppable Products</h3>';

                // Render the product list using a custom hook
                do_action('render_shoppable_image_product_list', $product_ids, $post_id);

                echo '</div>'; // End of the sidebar div

                // Hook after the sidebar, for additional customization
                do_action('after_shoppable_image_sidebar', $product_ids, $post_id);

                $sidebar_content = ob_get_clean(); // Capture the sidebar HTML
                return $content . $sidebar_content; // Append sidebar after the content
            }
        }

        return $content; // If no product IDs, return the original content
    }

    // Function to render the product list
    public function render_product_list($product_ids, $post_id)
    {
        foreach ($product_ids as $product_id) {
            // Retrieve the WooCommerce product object
            $product = wc_get_product($product_id);

            if ($product) {
                // Set the global $product object to ensure WooCommerce templates work
                global $product;
                $product = wc_get_product($product_id);

                echo '<div class="shoppable-product">';
                echo '<h4>' . esc_html($product->get_name()) . '</h4>'; // Product name

                // Display the WooCommerce add-to-cart form for this product
                woocommerce_template_single_add_to_cart();

                echo '</div>'; // End shoppable-product div
            }
        }
    }

    // Optional custom wrapper before the sidebar
    public function custom_wrapper_before_sidebar($product_ids, $post_id)
    {
        echo '<div class="custom-sidebar-wrapper">';
    }

    // Optional custom wrapper after the sidebar
    public function custom_wrapper_after_sidebar($product_ids, $post_id)
    {
        echo '</div>'; // Close the custom wrapper
    }
}
