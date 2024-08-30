// hooks/useMediaDisplay.ts
import { useMemo } from 'react';
import { FeaturedMedia } from 'common/types';

type MediaDisplayState = {
  showLoader: boolean;
  showMediaUpload: boolean;
  showCurrentMedia: boolean;
};

export const useMediaDisplay = (
  hasResolved: boolean,
  currentMedia: FeaturedMedia | null
): MediaDisplayState => {
  const mediaDisplayState = useMemo(() => {
    const showLoader = !hasResolved && !currentMedia;
    const showMediaUpload = !currentMedia && hasResolved;
    const showCurrentMedia = Boolean(currentMedia) && hasResolved;

    return {
      showLoader,
      showMediaUpload,
      showCurrentMedia,
    };
  }, [hasResolved, currentMedia]);

  return mediaDisplayState;
};
