import { ClickXY } from 'common/types';
import { ACTIONS, Action } from '../EditorContext/reducer';
import {
	LegacyRef,
} from '@wordpress/element';

export function useImageCoordinates(
	imgRef: React.RefObject< HTMLImageElement > | LegacyRef< HTMLImageElement > | null,
	dispatch: React.Dispatch< Action >
) {
	const captureClickXY = (
		e: React.MouseEvent< HTMLImageElement > | PointerEvent
	) => {
		if ( !imgRef ) {
			return;
		}

		let current: HTMLImageElement | null = null;
		if (
			imgRef &&
			typeof imgRef === 'object' &&
			'current' in imgRef
		) {
			current = (imgRef as React.RefObject<HTMLImageElement>).current;
		}

		if ( current ) {
			const rect = current.getBoundingClientRect();
			const offsetX = e.pageX - rect.left;
			const offsetY = e.pageY - rect.top;
			const xy = [
				offsetX / rect.width,
				offsetY / rect.height,
			] as ClickXY;

			dispatch( { type: ACTIONS.SET_CLICK_XY, payload: xy } );
		} else {
			resetClickXY();
		}
	};

	const resetClickXY = () => {
		const xy = [ 0, 0 ] as ClickXY;
		dispatch( { type: ACTIONS.SET_CLICK_XY, payload: xy } );
	};

	return { captureClickXY, resetClickXY };
}
