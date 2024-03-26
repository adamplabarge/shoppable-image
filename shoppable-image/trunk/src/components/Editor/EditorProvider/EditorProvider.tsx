/**
 * The EditorProvider component.
 * 
 * This component provides the editor context to the Editor component.
 * It uses the useEntityRecords hook to get the records of the post type with _embed: true.
 * This gets the media from the post and sets the current media.
 */
import { useState, useEffect, createContext } from 'react';
import { useEntityRecords } from '@wordpress/core-data';
import { getPostMedia } from 'common/utils';
import { select } from '@wordpress/data';
import { iPost, iPostTypeMedia } from 'common/types';

export interface iEditorContentProvider {
	currentMedia: iPostTypeMedia | null;
	hasResolved: boolean;
	setCurrentMedia: ( arg0: iPostTypeMedia | null ) => void;
}

export type iUseEntityRecords = Partial< iPost >;

/**
 * The EditorContext. 
 */
const EditorContext = createContext< iEditorContentProvider >( {
	currentMedia: null,
	hasResolved: false,
	setCurrentMedia: () => {
		/** do nothing */
	},
} );

/**
 * The EditorProvider component.
 */
const EditorProvider = ( { children } ) => {

	// Get the current post id, status, and type.
	const { id, status, type } = select( 'core/editor' ).getCurrentPost();

	// Get the records of the post type with _embed: true.
	const { hasResolved, records } = useEntityRecords< iUseEntityRecords >(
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
	const media = post ? getPostMedia( post as iPostTypeMedia ) : null;

	//	Set the current media.
	const [ currentMedia, setCurrentMedia ] = useState< iPostTypeMedia | null >(
		media
	);

	// Set the current media when the media is loaded.
	useEffect( () => {
		if ( media ) setCurrentMedia( media );
	}, [ media ] );

	// The context value.
	const contextValue = {
		hasResolved,
		currentMedia,
		setCurrentMedia,
	};

	return (
		<EditorContext.Provider value={ contextValue }>
			{ children }
		</EditorContext.Provider>
	);
};

export { EditorContext, EditorProvider };
