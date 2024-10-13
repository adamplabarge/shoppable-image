<?php
/**
 * The template for displaying single Shoppable Image posts.
 *
 * This template can be overridden by copying it to yourtheme/single-shoppable-image.php.
 *
 * @package wpplugz-shoppable-image-pro
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

get_header(); ?>

<main id="primary" class="site-main">

    <?php
    while ( have_posts() ) :
        the_post();
        ?>

        <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
            <header class="entry-header">
                <?php the_title( '<h1 class="entry-title">', '</h1>' ); ?>
            </header><!-- .entry-header -->

            <div class="entry-content">
                TEST CUSTOM TEMPLATE
                <?php
                // Display the content of the post.
                the_content();
                ?>
            </div><!-- .entry-content -->

            <footer class="entry-footer">
                <?php
                // Display post categories, tags, or other relevant footer info.
                the_category();
                the_tags( '<span class="tag-links">', ', ', '</span>' );
                ?>
            </footer><!-- .entry-footer -->
        </article><!-- #post-<?php the_ID(); ?> -->

    <?php endwhile; // End of the loop. ?>

</main><!-- #main -->

<?php
get_sidebar();
get_footer();
