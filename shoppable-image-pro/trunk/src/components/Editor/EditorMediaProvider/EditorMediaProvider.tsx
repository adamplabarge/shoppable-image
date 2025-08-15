/**
 * The EditorProvider component.
 *
 * This component provides the editor context to the Editor component.
 * It uses the useEntityRecords hook to get the records of the post type with _embed: true.
 * This gets the media from the post and sets the current media.
 */
import { useState, useEffect, createContext, ReactNode } from '@wordpress/element';
import { useEntityRecords } from '@wordpress/core-data';
import { getMediaFromPost } from 'common/utils';
import { select } from '@wordpress/data';
import { Post, PostTypeMedia } from 'common/types';

export type SetCurrentMediaFn = ( arg0: PostTypeMedia | null ) => void;

export type EditorMediaProviderProps = {
	currentMedia: PostTypeMedia | null;
	hasResolved: boolean;
	setCurrentMedia: SetCurrentMediaFn;
};

export type UseEntityRecords = Partial< Post >;

/**
 * The EditorContext.
 */
const EditorMediaContext = createContext< EditorMediaProviderProps >( {
	currentMedia: null,
	hasResolved: false,
	setCurrentMedia: () => {
		/** do nothing */
	},
} );

/**
 * The EditorProvider component.
 * @param root0
 * @param root0.children
 */
const EditorMediaProvider = ( { children }: { children: ReactNode } ) => {
	// Get the current post id, status, and type.
	const { id, status, type } = select( 'core/editor' ).getCurrentPost();

	// Get the records of the post type with _embed: true.
	const { hasResolved, records } = useEntityRecords< UseEntityRecords >(
		'postType',
		type,
		{
			include: [ id ],
			_embed: true,
			status,
		}
	);

	// Get the first post from the records.
	const post =
		Array.isArray( records ) && records.length ? records[ 0 ] : null;

	// Get the media from the post.
	const media = post ? getMediaFromPost( post as PostTypeMedia ) : null;

	//	Set the current media.
	const [ currentMedia, setCurrentMedia ] = useState< PostTypeMedia | null >(
		media as PostTypeMedia
	);

	// Set the current media when the media is loaded.
	useEffect( () => {
		if ( media ) {
			setCurrentMedia( media as PostTypeMedia );
		}
	}, [ media ] );

	// The context value.
	const contextValue = {
		hasResolved,
		currentMedia,
		setCurrentMedia,
	};

	return (
		<EditorMediaContext.Provider value={ contextValue }>
			{ children }
		</EditorMediaContext.Provider>
	);
};

export { EditorMediaContext, EditorMediaProvider };
