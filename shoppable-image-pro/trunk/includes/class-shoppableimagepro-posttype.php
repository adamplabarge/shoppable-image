<?php

/**
 * Shoppable Image Post Type Class
 *
 * This class handles the registration and management of the shoppable image post type.
 *
 * @package WPPlugz\ShoppableImagePro
 * @since 1.0.0
 */

if (! defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

/**
 * Class ShoppableImagePostType
 *
 * This class registers the shoppable image post type, forces featured images on save,
 * and sets up REST API query filters for products and product variations.
 *
 * @since 1.0.0
 */
class ShoppableImagePro_PostType
{

	/**
	 * The post type for shoppable images.
	 *
	 * @var string
	 */
	private $post_type = 'shoppable_image';

	/**
	 * Constructor for the Shoppable Image Post Type class.
	 *
	 * Initializes the post type, forces featured image on save, and sets up filters for REST API queries.
	 *
	 * @since 1.0.0
	 */
	public function __construct()
	{
		add_action('init', array($this, 'add_post_type'));
		add_action('save_post_shoppable_image', array($this, 'force_featured_image'));
		add_action('save_post_shoppable_image', [$this, 'generate_shoppable_thumbnails'], 20, 2);
		add_action('rest_prepare_shoppable_image', array($this, 'prepare_embedded_media'), 10, 3);
		add_filter('post_thumbnail_html', array($this, 'remove_shoppable_image_featured_image'), 10, 3);
		add_filter('rest_product_query', array($this, 'rest_meta_key_query'), 10, 2);
		add_filter('posts_clauses', array($this, 'posts_clauses_filter'), 10, 2);
		add_filter('rest_product_variation_query', array($this, 'rest_meta_key_query'), 10, 2);
		add_filter('template_include', array($this, 'load_shoppable_image_template'));
	}

	/**
	 * Loads the shoppable image template for single shoppable image posts.
	 *
	 * Checks if the current post is a shoppable image and returns the appropriate template.
	 *
	 * @param string $template The current template.
	 * @return string The template to use for shoppable images.
	 */
	public function load_shoppable_image_template($template)
	{
		if (is_singular('shoppable_image')) {
			// Check if the theme has an override template.
			$theme_template = locate_template('single-shoppable-image.php');

			if ($theme_template) {
				// Use the theme template if it exists.
				return $theme_template;
			} else {
				// Otherwise, use the plugin's default template.
				return WPPLUGZ_SHOPPABLE_IMAGE_PRO_PLUGIN_DIR . 'templates/single-shoppable-image.php';
			}
		}

		return $template;
	}

	/**
	 * Checks if the current post is a shoppable image post.
	 *
	 * @param int|bool $id The post ID to check. If false, checks the current post.
	 * @return bool True if the post is a shoppable image, false otherwise.
	 */
	public function get_is_shoppable_image_post($id = false)
	{
		$post_type = $id ? get_post_type($id) : get_post_type(get_the_ID());

		return $post_type === $this->post_type;
	}

	/**
	 * Removes the featured image HTML for shoppable image posts on single view.
	 *
	 * This prevents the featured image from being displayed in single shoppable image posts.
	 *
	 * @param string $html The HTML for the featured image.
	 * @param int    $post_id The ID of the post.
	 * @return string The modified HTML or empty string if it's a shoppable image post.
	 */
	public function remove_shoppable_image_featured_image($html, $post_id)
	{
		$is_shoppable_image_post = $this->get_is_shoppable_image_post($post_id);

		return is_single() && $is_shoppable_image_post ? '' : $html;
	}

	/**
	 * Modifies the REST API query arguments for products and product variations to include meta key queries.
	 *
	 * This allows searching products by a specific meta key and value, along with a search term.
	 *
	 * @param array           $args The query arguments.
	 * @param WP_REST_Request $request The REST request object.
	 * @return array Modified query arguments.
	 */
	public function rest_meta_key_query($args, $request)
	{
		// Run ONLY if your plugin explicitly set the flag
		if (! $request->get_param('wpplugz_shoppable_images')) {
			return $args;
		}

		$search     = $request->get_param('search');
		$meta_key   = $request->get_param('meta_key');
		$meta_value = $request->get_param('meta_value');

		// Only do special behavior when both search and meta_key/meta_value are present
		if ($search && $meta_key && $meta_value && '_sku' === $meta_key) {
			// Remove the default 's' to avoid WP combining it with meta_query as AND
			// We'll handle search matching ourselves in posts_clauses.
			unset($args['s']);

			// Tell posts_clauses to run the special logic and pass the raw term
			$args['__search_or_sku'] = true;
			$args['__search_term']   = $search;
			$args['__search_meta']   = array(
				'key'   => $meta_key,
				'value' => $meta_value,
			);

			// Ensure we still end up searching products/variations
			$args['post_type'] = array('product', 'product_variation');

			// Remove any meta_query we would have added previously (we'll join and query manually)
			if (isset($args['meta_query'])) {
				unset($args['meta_query']);
			}
		}

		return $args;
	}

	/**
	 * posts_clauses filter to alter SQL for the flagged queries.
	 *
	 * Builds WHERE: (title/content/excerpt LIKE %term%) OR (pm.meta_key = '_sku' AND pm.meta_value LIKE %term%)
	 * 
	 * @param array $clauses The SQL clauses for the query.
	 * @param WP_Query      $query The query object.
	 * @return array Modified SQL clauses for the query.
	 */
	public function posts_clauses_filter($clauses, $query)
	{
		// Only run for queries we flagged above
		if (empty($query->query_vars['__search_or_sku'])) {
			return $clauses;
		}

		global $wpdb;

		$term = isset($query->query_vars['__search_term']) ? $query->query_vars['__search_term'] : '';
		$meta = isset($query->query_vars['__search_meta']) ? $query->query_vars['__search_meta'] : array();

		if ('' === $term || empty($meta['key'])) {
			return $clauses;
		}

		// Safely prepare the LIKE term
		$like = '%' . $wpdb->esc_like($term) . '%';

		// Add a LEFT JOIN to postmeta (alias pm_sku) for the sku meta key
		// Avoid duplicate join if something else added it already
		if (false === strpos($clauses['join'], "pm_sku")) {
			$clauses['join'] .= $wpdb->prepare(
				" LEFT JOIN {$wpdb->postmeta} pm_sku ON ({$wpdb->posts}.ID = pm_sku.post_id AND pm_sku.meta_key = %s) ",
				$meta['key']
			);
		}

		// Build the search part for title/content/excerpt
		$post_search_sql = $wpdb->prepare(
			" ( {$wpdb->posts}.post_title LIKE %s OR {$wpdb->posts}.post_content LIKE %s OR {$wpdb->posts}.post_excerpt LIKE %s ) ",
			$like,
			$like,
			$like
		);

		// Build the sku meta search condition
		$sku_search_sql = $wpdb->prepare(" ( pm_sku.meta_value LIKE %s ) ", $like);

		// Now we need to replace the existing search clause. The REST API/WP_Query would normally
		// have created a search WHERE snippet. We will attempt to remove any existing search clause,
		// then append our combined OR clause.
		//
		// The existing search clause often looks like: AND ((... LIKE '...') )
		// We'll remove any occurrences of "AND ((" ... "))" that contain LIKE on posts table columns.
		// This regex is conservative: it only removes chunks that contain "LIKE" and "post_title" or "post_content".
		$where = $clauses['where'];

		// Remove existing core search chunks (attempt):
		$where = preg_replace(
			'/\s+AND\s+\(\([^\)]*(?:post_title|post_content|post_excerpt)[^\)]*LIKE[^\)]*\)\)/i',
			'',
			$where
		);

		// Trim whitespace
		$where = trim($where);

		// If the clause ends up empty, start with a WHERE 1=1 base (unlikely)
		if ('' === $where) {
			$where = " WHERE 1=1 ";
		}

		// Append our combined OR search. We'll wrap it in parentheses and AND it with existing where.
		// This ensures other constraints (post_status, post_type, etc.) remain enforced.
		$combined = " AND ( {$post_search_sql} OR {$sku_search_sql} ) ";

		$clauses['where'] = $where . $combined;

		// Because we joined postmeta, ensure distinct results (avoid duplicated rows due to join)
		if (false === stripos($clauses['fields'], 'DISTINCT')) {
			$clauses['fields'] = " DISTINCT " . $clauses['fields'];
		}

		return $clauses;
	}

	/**
	 * Registers the shoppable image post type.
	 *
	 * This function sets up the labels and arguments for the shoppable image post type.
	 *
	 * @since 1.0.0
	 */
	public function add_post_type()
	{

		// phpcs:ignore -- using base64_encode for benign SVG encoding
		$menu_icon = base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="#a7aaad" d="M71.11,0h881.78c39.25,0,71.11,31.86,71.11,71.11v881.78c0,39.25-31.86,71.11-71.11,71.11H71.11c-39.25,0-71.11-31.86-71.11-71.11V71.11C0,31.86,31.86,0,71.11,0ZM910.22,910.22V113.78H113.78v796.44h796.44ZM426.67,284.44c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33ZM853.33,227.56v568.89c0,31.29-25.6,56.89-56.89,56.89H227.56c-31.29,0-56.89-25.6-56.89-56.89v-398.22c113.78,0,95.81,108.79,209.59,108.79s170.67-284.44,473.08-279.45ZM803.24,519.86c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33ZM632.57,690.53c0-46.93-38.4-85.33-85.33-85.33s-85.33,38.4-85.33,85.33,38.4,85.33,85.33,85.33,85.33-38.4,85.33-85.33Z"/></svg>');

		$labels = array(
			'name'                  => _x('Shoppable Image', 'Post Type General Name', 'wpplugz-shoppable-image-pro'),
			'singular_name'         => _x('Shoppable Image', 'Post Type Singular Name', 'wpplugz-shoppable-image-pro'),
			'menu_name'             => __('Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'name_admin_bar'        => __('Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'archives'              => __('Shoppable Image Archives', 'wpplugz-shoppable-image-pro'),
			'attributes'            => __('Shoppable Image Attributes', 'wpplugz-shoppable-image-pro'),
			'parent_item_colon'     => __('Parent Shoppable Image:', 'wpplugz-shoppable-image-pro'),
			'all_items'             => __('All Shoppable Images', 'wpplugz-shoppable-image-pro'),
			'add_new_item'          => __('Add New Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'add_new'               => __('Add New Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'new_item'              => __('New Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'edit_item'             => __('Edit Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'update_item'           => __('Update Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'view_item'             => __('View Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'view_items'            => __('View Shoppable Images', 'wpplugz-shoppable-image-pro'),
			'search_items'          => __('Search Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'not_found'             => __('Not found', 'wpplugz-shoppable-image-pro'),
			'not_found_in_trash'    => __('Not found in Trash', 'wpplugz-shoppable-image-pro'),
			'featured_image'        => __('Featured Image', 'wpplugz-shoppable-image-pro'),
			'set_featured_image'    => __('Set featured image', 'wpplugz-shoppable-image-pro'),
			'remove_featured_image' => __('Remove featured image', 'wpplugz-shoppable-image-pro'),
			'use_featured_image'    => __('Use as featured image', 'wpplugz-shoppable-image-pro'),
			'insert_into_item'      => __('Insert into item', 'wpplugz-shoppable-image-pro'),
			'uploaded_to_this_item' => __('Uploaded to this item', 'wpplugz-shoppable-image-pro'),
			'items_list'            => __('Shoppable Images list', 'wpplugz-shoppable-image-pro'),
			'items_list_navigation' => __('Shoppable Images list navigation', 'wpplugz-shoppable-image-pro'),
			'filter_items_list'     => __('Filter items list', 'wpplugz-shoppable-image-pro'),
		);
		$args   = array(
			'label'               => __('Shoppable Image', 'wpplugz-shoppable-image-pro'),
			'description'         => __('Shoppable Image Description', 'wpplugz-shoppable-image-pro'),
			'labels'              => $labels,
			'hierarchical'        => false,
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 30,
			'menu_icon'           => 'data:image/svg+xml;base64,' . $menu_icon,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => true,
			'exclude_from_search' => false,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
			'show_in_rest'        => true,
			'template_lock'       => 'all',
			'supports'            => array('title', 'thumbnail', 'editor'),
			'template'            => array(
				array(
					'wpplugz/editor-block',
					array(
						'placeholder' => 'Shoppable Image',
					),
				),
			),
		);

		register_post_type($this->post_type, $args);
	}

	/**
	 * Forces the featured image to be set when saving a shoppable image post.
	 *
	 * This function reads the JSON body from the request and sets the featured media if it exists.
	 *
	 * @param int $post_id The ID of the post being saved.
	 */
	public function force_featured_image($post_id)
	{
		$body = wp_kses_post(file_get_contents('php://input'));
		$json = json_decode(sanitize_text_field($body));

		if (null !== $json && property_exists($json, 'featured_media')) {
			set_post_thumbnail($post_id, $json->featured_media);
		}
	}

	/**
	 * Generates shoppable thumbnails for products associated with the shoppable image post.
	 *
	 * This function reads the JSON body from the request to find product IDs and generates thumbnails for them.
	 *
	 * @param int      $post_id The ID of the post being saved.
	 * @param \WP_Post $post    The post object being saved.
	 */
	public function generate_shoppable_thumbnails(int $post_id, \WP_Post $post): void
	{
		// Bail conditions
		if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
			return;
		}

		if ($post->post_type !== 'shoppable_image') {
			return;
		}

		if (wp_is_post_revision($post_id)) {
			return;
		}


		$body = file_get_contents('php://input');
		if (! $body) {
			return;
		}

		$json = json_decode($body);
		if (! $json || empty($json->content)) {
			return;
		}

		// Parse blocks to find product IDs
		$blocks = parse_blocks($json->content);

		foreach ($blocks as $block) {

			if ($block['blockName'] !== 'wpplugz/editor-block') {
				continue;
			}

			if (empty($block['attrs']['dots'])) {
				continue;
			}

			foreach ($block['attrs']['dots'] as $dot) {

				if (empty($dot['product_id'])) {
					continue;
				}
				$this->maybe_generate_product_thumbnail(
					$post_id,
					(int) $dot['product_id']
				);
			}
		}
	}

	/**
	 * Generates a shoppable thumbnail for a product if it doesn't already exist.
	 *
	 * @param int $post_id    The ID of the shoppable image post.
	 * @param int $product_id The ID of the product.
	 */
	private function maybe_generate_product_thumbnail(int $post_id, int $product_id): void
	{
		$product = wc_get_product($product_id);
		if (!$product) {
			return;
		}

		$attachment_id = $this->resolve_product_image_id($product);
		if (!$attachment_id) {
			error_log("[wpplugz] Cannot generate shoppable thumbnail: no image found for product ID {$product_id}.");
			return;
		}

		// Plugin-specific meta key (IMPORTANT)
		$meta_key = '_wpplugz_shoppable_thumb';

		$existing = get_post_meta($attachment_id, $meta_key, true);
		if ($existing) {
			return; // already generated
		}

		$thumb_id = $this->create_ratio_thumbnail($attachment_id);
		if ($thumb_id) {
			update_post_meta($attachment_id, $meta_key, $thumb_id);
		}
	}

	/**
	 * Resolves the most appropriate product image ID for a given WooCommerce product.	
	 * The resolution follows a specific order: featured image, gallery image, variation image,
	 * block editor content image, and finally classic editor/HTML image.
	 * @param WC_Product $product The WooCommerce product object.
	 * @return int The ID of the resolved product image, or 0 if none found.
	 */
	private function resolve_product_image_id(WC_Product $product): int
	{

		// 1. Featured image
		$image_id = $this->get_featured_image_id($product);
		if ($image_id) {
			return $image_id;
		}

		return 0;
	}

	/**
	 * Retrieves the featured image ID of a WooCommerce product.
	 *
	 * @param WC_Product $product The WooCommerce product object.
	 * @return int The ID of the featured image, or 0 if none exists.
	 */
	private function get_featured_image_id(WC_Product $product): int
	{
		return (int) $product->get_image_id();
	}

	/**
	 * Creates a ratio-preserving thumbnail for the given attachment.
	 *
	 * @param int $attachment_id The ID of the attachment to create a thumbnail for.
	 * @return int|null The ID of the new thumbnail attachment, or null on failure.
	 */
	private function create_ratio_thumbnail(int $attachment_id): ?int
	{
		// --- Check required functions ---
		$required_functions = [
			'get_attached_file',
			'wp_upload_dir',
			'wp_insert_attachment',
			'wp_update_attachment_metadata',
		];

		foreach ($required_functions as $fn) {
			if (!function_exists($fn)) {
				error_log("[wpplugz] Cannot create thumbnail: required function {$fn} does not exist.");
				return null;
			}
		}

		$file = get_attached_file($attachment_id);
		if (!$file || !file_exists($file)) {
			error_log("[wpplugz] Cannot create thumbnail: file for attachment {$attachment_id} not found.");
			return null;
		}

		$image_data = @file_get_contents($file);
		if (!$image_data) {
			error_log("[wpplugz] Cannot create thumbnail: failed to read file {$file}.");
			return null;
		}

		$src = @imagecreatefromstring($image_data);
		if (!$src) {
			error_log("[wpplugz] Cannot create thumbnail: failed to create image from file {$file}.");
			return null;
		}

		$src_w = imagesx($src);
		$src_h = imagesy($src);

		$target = 600;

		$scale = min($target / $src_w, $target / $src_h);
		$new_w = (int) round($src_w * $scale);
		$new_h = (int) round($src_h * $scale);

		// Create 600x600 transparent canvas
		$canvas = imagecreatetruecolor($target, $target);
		if (!$canvas) {
			error_log("[wpplugz] Cannot create thumbnail: failed to create canvas.");
			return null;
		}

		imagesavealpha($canvas, true);
		imagealphablending($canvas, false);
		$transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
		imagefill($canvas, 0, 0, $transparent);

		// Center the resized image
		$dst_x = (int)(($target - $new_w) / 2);
		$dst_y = (int)(($target - $new_h) / 2);

		if (!@imagecopyresampled($canvas, $src, $dst_x, $dst_y, 0, 0, $new_w, $new_h, $src_w, $src_h)) {
			error_log("[wpplugz] Cannot create thumbnail: failed to copy/resample image.");
			return null;
		}

		// --- Save PNG ---
		$upload_dir = wp_upload_dir();
		if (empty($upload_dir['path'])) {
			error_log("[wpplugz] Cannot create thumbnail: upload directory not found.");
			return null;
		}

		$info = pathinfo($file);
		$new_filename = sprintf('%s-wpplugz-600x600.png', $info['filename']);
		$new_path = trailingslashit($upload_dir['path']) . $new_filename;

		if (!@imagepng($canvas, $new_path, 6)) {
			error_log("[wpplugz] Cannot create thumbnail: failed to save PNG to {$new_path}.");
			return null;
		}

		// Let PHP free GD resources automatically (no imagedestroy)

		// --- Insert attachment ---
		$new_attachment_id = wp_insert_attachment([
			'post_mime_type' => 'image/png',
			'post_title'     => sanitize_file_name($new_filename),
			'post_status'    => 'inherit',
		], $new_path);

		if (!$new_attachment_id) {
			error_log("[wpplugz] Cannot create thumbnail: wp_insert_attachment failed for {$new_path}.");
			return null;
		}

		// Minimal metadata
		wp_update_attachment_metadata($new_attachment_id, [
			'file'   => _wp_relative_upload_path($new_path),
			'width'  => $target,
			'height' => $target,
			'sizes'  => [],
		]);

		return $new_attachment_id;
	}

	/**
	 * Prepare the embedded media for the shoppable image post type.
	 * @since 1.0.1
	 */
	public function prepare_embedded_media($response, $post, $request)
	{
		$data = $response->get_data();

		if ($data['featured_media']) {
			$media_id = $data['featured_media'];
			$media_post = get_post($media_id);
			if ($media_post) {
				$response->data['_embedded']['wp:featuredmedia'] = [
					[
						'id'            => $media_post->ID,
						'source_url'    => wp_get_attachment_url($media_post->ID),
						'media_details' => wp_get_attachment_metadata($media_post->ID),
						'media_type'    => get_post_mime_type($media_post->ID),
						'title'         => ['rendered' => $media_post->post_title],
						'caption'       => ['rendered' => $media_post->post_excerpt],
					]
				];
			}
		}

		return $response;
	}
}
