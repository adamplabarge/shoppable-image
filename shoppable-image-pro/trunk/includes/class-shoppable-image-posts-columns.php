<?php

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImagePostsColumns
{
    public function __construct()
    {
      add_filter('manage_shoppable_image_posts_columns', array($this, 'add_featured_image_column'));
      add_action('manage_shoppable_image_posts_custom_column', array($this, 'show_featured_image_column'), 10, 2);
      add_filter('manage_edit-shoppable_image_sortable_columns', array($this, 'sortable_featured_image_column'));
      add_action('admin_head', array($this, 'shoppable_image_admin_column_style'));

    }

    // Add a new column for the featured image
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

    // Display the featured image in the new column
    function show_featured_image_column($column, $post_id) {
        if ($column === 'featured_image') {
            $thumbnail = get_the_post_thumbnail($post_id, array(60, 60));
            echo $thumbnail ?: '—';
        }
    }

    // Make the column sortable (not by image, but consistent with UI)
    function sortable_featured_image_column($columns) {
        // Not really sortable, but keeps consistent
        return $columns;
    }

    // Add CSS to make image column cleaner in admin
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
