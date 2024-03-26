import { createContext } from 'react';
import { useEntityRecords } from '@wordpress/core-data';
import { getPostMedia, parseFor } from 'common/utils';
import { SHOPPABLE_IMAGE_POST_TYPE } from 'common/constants';
import { iPostTypeMedia, iDot } from 'common/types';
export interface iShoppableImageProvider {
	media: iPostTypeMedia | null;
	dots: iDot[];
	hasResolved: boolean;
	postNotFound: boolean;
}

export type iUseEntityRecords = iPostTypeMedia;

/** */
const ShoppableImageContext = createContext< iShoppableImageProvider >( {
	media: null,
	hasResolved: false,
	dots: [],
	postNotFound: false,
} );

/**
 *
 * @param root0
 * @param root0.shoppable_image_post_id
 * @param root0.children
 */
// eslint-disable-next-line camelcase
const ShoppableImageProvider = ( { shoppable_image_post_id, children } ) => {
	const { hasResolved, records } = useEntityRecords< iUseEntityRecords >(
		'postType',
		SHOPPABLE_IMAGE_POST_TYPE,
		{
			include: [ shoppable_image_post_id ], // eslint-disable-line camelcase
			_embed: true,
		}
	);

	const post =
		Array.isArray( records ) && records.length ? records[ 0 ] : null;
	const media = post ? getPostMedia( post ) : null;
	const dots = post ? parseFor( post?.content?.raw, 'dots' ) : null;

	const postNotFound =
		Array.isArray( records ) &&
		records.length === 0 &&
		shoppable_image_post_id; // eslint-disable-line camelcase

	return (
		<ShoppableImageContext.Provider
			value={ {
				media,
				dots,
				hasResolved,
				postNotFound,
			} }
		>
			{ children }
		</ShoppableImageContext.Provider>
	);
};

export { ShoppableImageContext, ShoppableImageProvider };
