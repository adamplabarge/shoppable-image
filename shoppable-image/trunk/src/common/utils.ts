import { parse } from '@wordpress/block-serialization-default-parser';
import { Post, PostTypeMedia, FeaturedMedia } from 'common/types';

/**
 * Get the featured media from the post object.
 *
 * @param  post  - The post object.
 * @param  index - The index of the featured media.
 * @return {FeaturedMedia | null} - The featured media object.
 */
export const getPostMedia = (
	post: PostTypeMedia,
	index = 0
): FeaturedMedia | null => {
	console.log( 'getPostMedia post:', post );
	console.log( 'getPostMedia index:', index );
	if ( ! post ) return null;
	const _embedded = post?._embedded;
	if ( _embedded ) {
		if ( 'wp:featuredmedia' in _embedded ) {
			return _embedded[ 'wp:featuredmedia' ][ index ];
		}
	}
	return null;
};

/**
 * Get the featured media Id from the post object.
 *
 * @param  post  - The post object.
 * @param  index - The index of the featured media.
 * @return {number | null} - The featured media id.
 */
export const getPostMediaId = ( post: Post, index = 0 ): number | null => {
	const media = getPostMedia( < PostTypeMedia >post, index );
	if ( media ) return media.id;
	return null;
};

/**
 * Gets the rendered title from the post object.
 * @param {Object} post - The post object.
 * @return {string | null} - The rendered title.
 */
export const getRawTitle = ( post: Post ): string | null =>
	post?.title?.raw || null;

/**
 * Parses the raw attributes string and returns the attribute value.
 * @param {string}  raw  - The raw attributes string.
 * @param {string}  attr - The attribute to parse.
 * @param {boolean} all  - If true, returns all the parsed attributes.
 * @return {string | null} - The parsed attribute value.
 */
export const parseFor = (
	raw: string | undefined,
	attr: string | undefined,
	all: boolean = false
): string | Array< any > | null => {
	if ( ! raw || ! attr ) return null;
	try {
		const parsed = parse( raw );
		if ( all && Array.isArray( parsed ) ) return parsed;

		if ( parsed[ 0 ] ) {
			const attrs = parsed[ 0 ].attrs;

			if ( attrs && attr in attrs ) return attrs[ attr ];
		}
	} catch ( e ) {
		throw new Error( e as string );
	}

	return null;
};
