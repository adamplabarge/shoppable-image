<?php

if (! defined('ABSPATH')) exit; // Exit if accessed directly

class ShoppableImageBlocks
{
    private $post_type = 'shoppable_image';

    public function __construct()
    {
        add_action('init', array($this, 'block_init'));
        add_action('enqueue_block_assets', array($this, 'block_assets'));
        add_filter('init', array($this, 'conditionally_deregister_block'), 25, 2);
        add_action('wp_print_scripts', array($this, 'reposition_scripts'), 1);
    }

    public function reposition_scripts()
    {
        wp_dequeue_script('wpplugz-editor-block-script');

        $js     = 'build/editor-block/script.js';

        wp_enqueue_script(
            'wpplugz-editor-block-script',
            plugins_url($js, __FILE__),
            array('jQuery'),
            filemtime(WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . $js),
            true
        );
    }

    public function block_init()
    {
        register_block_type(
            WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/build/selector-block',
            array(
                'render_callback' => array($this, 'render_callback_dynamic'),
            )
        );

        register_block_type(
            WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/build/editor-block',
            array(
                'render_callback' => array($this, 'render_callback_dynamic'),
            )
        );
    }

    public function block_assets()
    {
        $file_path = WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . 'build/selector-block/style-index.css';

        if (file_exists($file_path)) {
            wp_enqueue_style(
                'wpplugz-selector-block-style',
                WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . 'build/selector-block/style-index.css',
                array(),
                filemtime($file_path)
            );
        } else {
            error_log('File does not exist: ' . $file_path);
        }
    }

    public function conditionally_deregister_block()
    {
        // Ensure we are in the admin area
        if (is_admin() && isset($_GET['post'])) {
            // Sanitize and validate the post ID
            $post_id = absint($_GET['post']);

            // Ensure the post exists and is valid
            if ($post_id && get_post_status($post_id)) {
                $post_type = get_post_type($post_id);

                // Only deregister the block if it's not a 'shoppable_image' post
                if ($post_type !== 'shoppable_image') {
                    // Deregister the block from the block editor
                    unregister_block_type('wpplugz/editor-block');
                }
            }
        }
    }

    private function get_is_shoppable_image_post($id = false)
    {
        $postType = $id ? get_post_type($id) : get_post_type(get_the_ID());

        return $postType == $this->post_type;
    }

    private function get_shoppable_image_post_id($block_attributes)
    {
        $attributes = (object) $block_attributes;

        $alternative_id = $this->get_is_shoppable_image_post() ? get_the_ID() : 0;

        $id = (int) property_exists($attributes, 'shoppable_image_post_id')
            ? $attributes->shoppable_image_post_id
            : $alternative_id;

        return $id;
    }

    private function get_the_block_attributes($blocks)
    {
        // There has to be a better way to do all this type safety checking!
        $block = (array) array_key_exists(0, $blocks) ? (null === $blocks[0] ? array() : $blocks[0]) : array();

        // Get the attributes from the block.
        $block_attributes = (array) array_key_exists('attrs', $block) ? $block['attrs'] : array();

        return $block_attributes;
    }

    private function find_blocks($blocks, $target = 'wpplugz/editor-block')
    {
        $matches = array();

        foreach ($blocks as $block) {
            if ($block['blockName'] === $target) {
                $matches[] = $block;
            }

            if (count($block['innerBlocks'])) {
                $matches = array_merge(
                    $matches,
                    $this->find_blocks($block['innerBlocks'], $target)
                );
            }
        }

        return $matches;
    }

    private function get_shoppable_image_post_blocks($shoppable_image_post_id)
    {
        // Make sure the Shoppable Image post actually exists.
        $shoppable_image_post = get_post($shoppable_image_post_id);

        // If the post doesn't actually exist, bail.
        if ($shoppable_image_post) {

            // If there are Shoppable Image blocks in post_content, array $blocks will have length.
            $blocks = (array) $this->find_blocks(parse_blocks($shoppable_image_post->post_content));

            if (is_array($blocks)) {
                return $blocks;
            }
        }

        return array();
    }

    public function render_callback_dynamic($selector_block_attributes, $content)
    {
        // The $shoppable_image_post_id is used in the 'templates/shoppable-image.php'.
        $shoppable_image_post_id = $this->get_shoppable_image_post_id($selector_block_attributes);

        // Gutenberg block data from the shoppable image post.
        $blocks = $this->get_shoppable_image_post_blocks($shoppable_image_post_id);

        // Use the new helper function.
        return $this->render_shoppable_image($blocks, $shoppable_image_post_id, $content);
    }


    private function render_shoppable_image($blocks, $shoppable_image_post_id, $content = '')
    {
        if (count($blocks) !== 0) {
            $editor_block_attributes = $this->get_the_block_attributes($blocks);

            if (is_array($editor_block_attributes)) {
                // Define the variables you need in the template
                $template_data = [
                    'shoppable_image_post_id' => $shoppable_image_post_id,
                    'editor_block_attributes' => $editor_block_attributes,
                    'content' => $content,
                ];

                // Capture the template output
                $output = $this->get_template_output('shoppable-image.php', $template_data);

                // Fallback to content if the template output is empty
                if ($output === '' && $content !== '') {
                    $output = $content;
                }

                return $output;
            }
        }

        return $content;
    }

    /**
     * Function to include a template and pass data to it.
     *
     * @param string $template_name Name of the template file.
     * @param array  $data          Data to be passed to the template.
     * @return string               The captured output from the template.
     */
    private function get_template_output($template_name, array $data = [])
    {
        // Extract data to variables
        extract($data);

        //echo '<pre>' . print_r($data, true) . '</pre>';

        // Start output buffering
        ob_start();

        // Include the template file
        include WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . '/templates/' . $template_name;

        // Get the captured output
        return ob_get_clean();
    }
}
