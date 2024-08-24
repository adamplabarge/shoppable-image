import { useDispatch } from '@wordpress/data';

export function useMedia(setCurrentMedia) {

    	// Get the dispatch function from the editor store.
	const dispatch = useDispatch( 'core/editor' );

	// Destructure the dispatch functions.
	const { editPost, unlockPostSaving } = dispatch;

  const handleOnSelectMedia = (media) => {
      const { id } = media;
      setCurrentMedia(media);
      editPost({ featured_media: id });
      unlockPostSaving();
  };

  return { handleOnSelectMedia };
}
