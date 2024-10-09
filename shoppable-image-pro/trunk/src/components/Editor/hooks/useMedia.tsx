import { useDispatch } from '@wordpress/data';
import { PostTypeMedia } from 'common/types';
import { SetCurrentMediaFn } from '../EditorMediaProvider';

export function useMedia( setCurrentMedia: SetCurrentMediaFn ) {
	// Get the dispatch function from the editor store.
	const dispatch = useDispatch( 'core/editor' );

	// Destructure the dispatch functions.
	const { editPost, unlockPostSaving } = dispatch;

	const handleOnSelectMedia = ( media: PostTypeMedia ) => {
		if ( ! media ) {
			return;
		}
		const { id } = media;
		setCurrentMedia( media as PostTypeMedia );
		editPost( { featured_media: id } );
		unlockPostSaving();
	};

	return { onSelectMedia: handleOnSelectMedia };
}
