<?php
if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageSingleTemplateProductList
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
        // Hook into WordPress 'the_content' to append the sidebar
        add_filter('the_content', [$this, 'render_sidebar']);

        // Hook to render the product list
        add_action('render_shoppable_image_product_list', [$this, 'render_product_list'], 10, 2);

        // Optional hooks to customize before and after the sidebar
        add_action('before_shoppable_image_sidebar', [$this, 'custom_wrapper_before_sidebar'], 10, 2);
        add_action('after_shoppable_image_sidebar', [$this, 'custom_wrapper_after_sidebar'], 10, 2);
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
        if (is_singular('shoppable_image')) { // Only display on 'shoppable_image' post type
            $post_id = get_the_ID();

            // Get the product IDs
            $product_ids = $this->get_product_ids($post_id);

            // Only render the sidebar if we have product IDs
            if (!empty($product_ids)) {
                ob_start(); // Start output buffering to capture the sidebar output

                // Hook before the sidebar, for wrapping or customization
                do_action('before_shoppable_image_sidebar', $product_ids, $post_id);

                echo '<div class="shpimg__product-sidebar">';

                // Make the default heading text translatable
                $default_heading = __('Shoppable Products', 'your-text-domain');
                // Allow the h3 text to be customized via a filter
                $heading_text = apply_filters('shoppable_image_sidebar_heading', $default_heading);
                echo '<h3>' . esc_html($heading_text) . '</h3>';

                echo '<div class="shpimg__product-list">';
                // Render the product list using a custom hook
                do_action('render_shoppable_image_product_list', $product_ids, $post_id);

                echo '</div>'; // End of the product list div

                echo '</div>'; // End of the sidebar div

                // Hook after the sidebar, for additional customization
                do_action('after_shoppable_image_sidebar', $product_ids, $post_id);

                $sidebar_content = ob_get_clean(); // Capture the sidebar HTML
                return $content . $sidebar_content; // Append sidebar after the content
            }
        }

        return $content; // If no product IDs, return the original content
    }

    /**
     * Renders the product list in the sidebar.
     *
     * This function iterates through the provided product IDs and displays each product's
     * image, name, short description, price, and a link to the product page.
     *
     * @param array $product_ids An array of WooCommerce product IDs.
     * @param int $post_id The ID of the shoppable image post.
     */
    public function render_product_list($product_ids, $post_id)
    {
        foreach ($product_ids as $product_id) {
            // Retrieve the WooCommerce product object
            $product = wc_get_product($product_id);

            if ($product) {
                // Set the global $product object to ensure WooCommerce templates work
                global $product;
                $product = wc_get_product($product_id);

                echo '<li style="display: flex; flex-direction: row; align-items: center;">';

                // Product image
                echo '<div style="margin-right: 15px;">';
                echo $product->get_image(); // Display product image
                echo '</div>';

                // Product details (name, short description, price)
                echo '<div style="display: flex; flex-direction: column;">';
                echo '<h4>' . esc_html($product->get_name()) . '</h4>'; // Product name

                if ($product->get_short_description()) {
                    echo '<p>' . esc_html($product->get_short_description()) . '</p>'; // Short description
                }

                echo '<p>' . wc_price($product->get_price()) . '</p>'; // Product price
                echo '</div>'; // End product details div

                // Link to the product page
                echo '<a href="' . esc_url($product->get_permalink()) . '" style="margin-left: auto;">';
                echo __('View Product', 'text-domain'); // You can customize the text
                echo '</a>';

                echo '</li>'; // End flex container for the product
            }
        }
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
     * @param int $post_id The ID of the shoppable image post.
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
     * @param int $post_id The ID of the shoppable image post.
     * @return void
     */
    public function custom_wrapper_after_sidebar($product_ids, $post_id)
    {
        echo '</div>'; // Close the custom wrapper
    }
}
