<?php

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImagePostsColumns
{
    /**
     * Constructor for the Shoppable Image Posts Columns class.
     *
     * Initializes the columns for the shoppable image post type in the admin area.
     *
     * @since 1.0.0
     */
    public function __construct()
    {
      add_filter('manage_shoppable_image_posts_columns', array($this, 'add_featured_image_column'));
      add_action('manage_shoppable_image_posts_custom_column', array($this, 'show_featured_image_column'), 10, 2);
      add_filter('manage_edit-shoppable_image_sortable_columns', array($this, 'sortable_featured_image_column'));
      add_action('admin_head', array($this, 'shoppable_image_admin_column_style'));

    }

    /**
     * Adds a featured image column to the shoppable image post type in the admin area.
     * 
     * This function modifies the columns displayed in the admin list table for shoppable images,
     * adding a new column for the featured image.
     * 
     * @since 1.0.0
     * 
     * @param array $columns The existing columns.
     * @return array The modified columns with the featured image column added.
     */
    function add_featured_image_column($columns) {
        // Place the image column before the title
        $new_columns = [];

        foreach ($columns as $key => $value) {
            if ($key === 'cb') {
                $new_columns[$key] = $value;
                $new_columns['featured_image'] = __('Image', 'wpplugz-shoppable-image-pro');
            } else {
                $new_columns[$key] = $value;
            }
        }

        return $new_columns;
    }

    /**
     * Displays the featured image in the custom column for shoppable images.
     * 
     * This function retrieves the featured image for each shoppable image post and displays it in the admin list table.
     * If no featured image is set, it displays a placeholder.
     * 
     * @since 1.0.0
     * 
     * @param string $column The name of the column being displayed.
     * @param int $post_id The ID of the post being displayed.
     * @return void
     */
    function show_featured_image_column($column, $post_id) {
        if ($column === 'featured_image') {
            $thumbnail = get_the_post_thumbnail($post_id, array(60, 60));
            echo $thumbnail ?: '—';
        }
    }

    /**
     * Makes the featured image column sortable in the admin list table.
     * 
     * This function allows the featured image column to be sortable, although it does not implement actual sorting logic.
     * 
     * @since 1.0.0
     * 
     * @param array $columns The existing sortable columns.
     * @return array The modified sortable columns with the featured image column included.
     */
    function sortable_featured_image_column($columns) {
        // Not really sortable, but keeps consistent
        return $columns;
    }

    /**
     * Adds custom styles for the featured image column in the admin area.
     * 
     * This function adds CSS styles to adjust the width and alignment of the featured image column in the admin list table.
     * 
     * @since 1.0.0
     * 
     * @return void
     */
    function shoppable_image_admin_column_style() {
        $screen = get_current_screen();
        if ($screen && $screen->post_type === 'shoppable_image') {
            echo '<style>
                .column-featured_image { width: 70px; text-align: center; }
                .column-featured_image img { border-radius: 4px; }
            </style>';
        }
    }

}
