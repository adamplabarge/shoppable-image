import axios from 'axios';
import { parse } from '@wordpress/block-serialization-default-parser';
import { iPost, iPostTypeMedia, iFeaturedMedia } from 'common/types';

/**
 * Makes a get request to the desired post type and builds the query string based on an object.
 */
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
type T = /*unresolved*/ any;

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
 * @param post
 * @param index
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
 * @param post
 * @param index
 */
export const getPostMediaId = ( post: iPost, index = 0 ) => {
	const media = getPostMedia( <iPostTypeMedia>post, index );
	if ( media ) return media.id;
	return null;
};

/**
 *
 * @param {*} post
 * @return
 */
export const getPostRenderedTitle = ( post: iPost ) => post?.title?.rendered;

/**
 *
 * @param {*} raw
 * @param {*} attr
 * @param     all
 * @return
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
		console.error( e );
	}
};
