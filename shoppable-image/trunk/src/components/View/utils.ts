import { PostTypeMedia } from 'common/types';

type MediaDimensions = {
	height: number;
	width: number;
};

export function getMediaDimensions(media?: Partial<PostTypeMedia>): MediaDimensions {
	const height =
		media?.media_details?.height ??
		(media as any)?.height ??
		1;

	const width =
		media?.media_details?.width ??
		(media as any)?.width ??
		1;

	return { height, width };
}
