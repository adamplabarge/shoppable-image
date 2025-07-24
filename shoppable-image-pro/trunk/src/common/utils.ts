/* eslint-disable @typescript-eslint/no-explicit-any */

import { parse } from '@wordpress/block-serialization-default-parser';
import { Post, PostTypeMedia, FeaturedMedia } from 'common/types';

/**
 * Get the featured media from the post object.
 * @param post
 * @param index
 */
export const getMediaFromPost = (
	post: PostTypeMedia,
	index: number = 0
): FeaturedMedia | null => {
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
export const getIdFromPostMedia = ( post: Post, index = 0 ): number | null => {
	const media = getMediaFromPost( < PostTypeMedia >post, index );
	if ( media ) {
		return media.id;
	}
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
 * @return {string | Array<any> | null} - The parsed attribute value.
 */
export const parseFor = (
	raw: string | undefined,
	attr: string | undefined,
	all: boolean = false
): string | Array< any > | null => {
	if ( ! raw || ! attr ) {
		return null;
	}
	try {
		const parsed = parse( raw );
		if ( all && Array.isArray( parsed ) ) {
			return parsed;
		}

		if ( parsed[ 0 ] ) {
			const attrs = parsed[ 0 ].attrs;

			if ( attrs && attr in attrs ) {
				return attrs[ attr ];
			}
		}
	} catch ( e ) {
		throw new Error( e as string );
	}

	return null;
};

export const log = ( message: string, arg: any ): void => {
	if ( process.env.NODE_ENV === 'development' ) {
		console.log( message, arg );
	}
};
