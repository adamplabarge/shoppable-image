<?php

if (!defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageRestApi
{
    /**
     * Constructor for the Shoppable Image REST API class.
     *
     * Initializes the REST API fields and endpoints for shoppable images.
     *
     * @since 1.0.0
     */
    public function __construct()
    {
        // Register the post meta fields and other fields to be included in the REST API response
        add_action('rest_api_init', array($this, 'add_meta_to_rest_api'));

        // Register the custom REST API endpoint for currency
        add_action('rest_api_init', array($this, 'register_currency_endpoint'));
    }

    /**
     * Adds custom fields to the REST API response for WooCommerce products.
     *
     * This function registers additional fields such as product type, price, and SKU
     * to be included in the REST API response for WooCommerce products.
     *
     * @since 1.0.0
     */
    public function add_meta_to_rest_api()
    {
        register_rest_field(
            'product',
            'product_type',  // The key to use in the REST API response
            array(
                'get_callback' => function( $object ) {
                    $product_id = $object['id'];
                    
                    $product = wc_get_product( $product_id );
                    
                    return $product->get_type();
                },
                'schema' => array(
                    'description' => __('The WooCommerce product type.'),
                    'type'        => 'string',
                    'context'     => array('view', 'edit'),
                ),
            )
        );
        
        register_post_meta('product', '_price', [
            'show_in_rest' => true,
            'single'       => true,
            'type'         => 'string',
            'auth_callback' => function () {
                return current_user_can('edit_posts');
            },
            'sanitize_callback' => function ($meta_value) {
                return sanitize_text_field($meta_value);
            }
        ]);

        register_post_meta('product', '_sku', [
            'show_in_rest' => true,
            'single'       => true,
            'type'         => 'string',
            'auth_callback' => function () {
                return current_user_can('edit_posts');
            },
            'sanitize_callback' => function ($meta_value) {
                return sanitize_text_field($meta_value);
            }
        ]);
    }

    /**
     * Registers a custom REST API endpoint to fetch the WooCommerce currency symbol.
     *
     * This function sets up a new REST API route that returns the current WooCommerce currency symbol.
     *
     * @since 1.0.0
     */
    public function register_currency_endpoint()
    {
        // Register a new REST API route for fetching the WooCommerce currency
        register_rest_route('custom/v1', '/currency', array(
            'methods'  => 'GET',
            'callback' => array($this, 'get_woocommerce_currency_symbol_endpoint'),
            'permission_callback' => '__return_true', // Allow all requests to access this endpoint
        ));
    }

    /**
     * Callback function for the custom REST API endpoint to get the WooCommerce currency symbol.
     *
     * This function retrieves the current WooCommerce currency symbol and returns it in the response.
     *
     * @since 1.0.0
     *
     * @return WP_REST_Response The response containing the currency symbol.
     */
    public function get_woocommerce_currency_symbol_endpoint()
    {
        // Get the WooCommerce currency symbol
        $currency = get_woocommerce_currency();
        $currency_symbol = html_entity_decode(get_woocommerce_currency_symbol($currency));
    
        // Return the symbol in the response
        return rest_ensure_response(array(
            'currency' => $currency_symbol,
        ));
    }
}
