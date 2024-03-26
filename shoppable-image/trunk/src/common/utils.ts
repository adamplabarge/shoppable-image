import axios from 'axios';
import { parse } from '@wordpress/block-serialization-default-parser';
import { iPost, iPostTypeMedia, iFeaturedMedia } from 'common/types';

interface iGetPosts {
	restBase: string | boolean;
	per_page?: number;
	type?: string;
	search?: string;
	page?: number | boolean;
	order: string;
	order_by: string;
}

type TPost = iPost;
type T = any; // eslint-disable-line @typescript-eslint/no-explicit-any

/**
 * @param {boolean} restBase - The REST base of the post type.
 * @return {Promise<T>} - Promise object represents the response.
 */
export const getPosts = async ( {
	restBase = false,
	...args
}: iGetPosts ): Promise< T > => {
	const queryString = Object.keys( args )
		.map( ( arg ) => `${ arg }=${ args[ arg ] }` )
		.join( '&' );

	try {
		return await axios.get< { data: TPost[] } >(
			`/wp-json/wp/v2/${ restBase }?${ queryString }&_embed`
		);
	} catch ( error ) {
		return error;
	}
};

/**
 * Get the featured media from the post object.
 *
 * @param  post  - The post object.
 * @param  index - The index of the featured media.
 * @return {iFeaturedMedia | null} - The featured media object.
 */
export const getPostMedia = (
	post: iPostTypeMedia,
	index = 0
): iFeaturedMedia | null => {
	const _embedded = post._embedded;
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
export const getPostMediaId = ( post: iPost, index = 0 ) => {
	const media = getPostMedia( <iPostTypeMedia>post, index );
	if ( media ) return media.id;
	return null;
};

/**
 * Gets the rendered title from the post object.
 * @param {Object} post - The post object.
 * @return {string | null} - The rendered title.
 */
export const getPostRenderedTitle = ( post: iPost ) => post?.title?.rendered;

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
	all = false
) => {
	if ( ! raw || ! attr ) return null;
	try {
		const parsed = parse( raw );
		if ( all ) return parsed;

		if ( parsed[ 0 ] ) {
			const attrs = parsed[ 0 ].attrs;

			if ( attrs && attr in attrs ) return attrs[ attr ];
		}
	} catch ( e ) {
		throw new Error( e as string );
	}

	return null;
};
