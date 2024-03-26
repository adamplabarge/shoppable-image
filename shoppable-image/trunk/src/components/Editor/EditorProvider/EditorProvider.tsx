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

/** */
const EditorContext = createContext< iEditorContentProvider >( {
	currentMedia: null,
	hasResolved: false,
	setCurrentMedia: () => {
		/** do nothing */
	},
} );

/**
 *
 * @param root0
 * @param root0.children
 */
const EditorProvider = ( { children } ) => {
	const { id, status, type } = select( 'core/editor' ).getCurrentPost();

	const { hasResolved, records } = useEntityRecords< iUseEntityRecords >(
		'postType',
		type,
		{
			include: [ id ],
			_embed: true,
			status,
		}
	);

	const post =
		Array.isArray( records ) && records.length ? records[ 0 ] : null;
	const media = post ? getPostMedia( post as iPostTypeMedia ) : null;

	const [ currentMedia, setCurrentMedia ] = useState< iPostTypeMedia | null >(
		media
	);

	useEffect( () => {
		if ( media ) setCurrentMedia( media );
	}, [ media ] );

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
