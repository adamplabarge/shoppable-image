import { createContext, ReactNode } from '@wordpress/element';
import { useEntityRecords } from '@wordpress/core-data';
import { getMediaFromPost, parseFor } from 'common/utils';
import { SHOPPABLE_IMAGE_POST_TYPE } from 'common/constants';
import { PostTypeMedia, Dot } from 'common/types';
export interface iShoppableImageProvider {
	media: PostTypeMedia | null;
	dots: Dot[];
	hasResolved: boolean;
	postNotFound: boolean;
}

export type iUseEntityRecords = PostTypeMedia;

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
const ShoppableImageProvider = ( {
	// eslint-disable-next-line camelcase
	shoppable_image_post_id,
	children,
}: {
	shoppable_image_post_id: number;
	children: ReactNode;
} ) => {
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
	const media = post ? getMediaFromPost( post ) : null;
	const dots = post
		? ( parseFor( post?.content?.raw, 'dots' ) as Dot[] )
		: ( [] as Dot[] );

	const postNotFound =
		Array.isArray( records ) &&
		records.length === 0 &&
		Boolean( shoppable_image_post_id ); // eslint-disable-line camelcase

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
