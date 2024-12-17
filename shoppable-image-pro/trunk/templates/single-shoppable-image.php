<?php

/**
 * The template for displaying single Shoppable Image posts.
 *
 * This template can be overridden by copying it to yourtheme/single-shoppable-image.php.
 *
 * @package wpplugz-shoppable-image-pro
 */

// Exit if accessed directly.
if (! defined('ABSPATH')) {
    exit;
}

get_header(); ?>
<div id="primary" class="content-area">
    <main id="main" class="site-main" role="main">
        <?php
        while (have_posts()) :
            the_post();
        ?>

            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header">
                    <?php the_title('<h1 class="entry-title">', '</h1>'); ?>
                </header><!-- .entry-header -->

                <div class="entry-content">
                    TEST CUSTOM TEMPLATE
                    <?php
                    // Display the content of the post.
                    the_content();
                    ?>
                </div><!-- .entry-content -->
            </article><!-- #post-<?php the_ID(); ?> -->

        <?php endwhile; // End of the loop. 
        ?>

    </main><!-- #main -->
</div><!-- #primary -->

<?php
get_sidebar();
get_footer();
