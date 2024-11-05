<?php

if (!defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageRestApi
{
    public function init()
    {
        // Register the post meta fields
        add_action('rest_api_init', array($this, 'add_price_to_rest_api'));

        // Register the custom REST API endpoint for currency
        add_action('rest_api_init', array($this, 'register_currency_endpoint'));
    }

    public function add_price_to_rest_api()
    {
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

    public function register_currency_endpoint()
    {
        // Register a new REST API route for fetching the WooCommerce currency
        register_rest_route('custom/v1', '/currency', array(
            'methods'  => 'GET',
            'callback' => array($this, 'get_woocommerce_currency_symbol_endpoint'),
            'permission_callback' => '__return_true', // Allow all requests to access this endpoint
        ));
    }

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
