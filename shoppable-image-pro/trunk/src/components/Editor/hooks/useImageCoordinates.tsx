import { ClickXY } from 'common/types';
import { ACTIONS, Action } from '../EditorContext/reducer';

export function useImageCoordinates(
	imgRef: React.RefObject< HTMLImageElement >,
	dispatch: React.Dispatch< Action >
) {
	const captureClickXY = (
		e: React.MouseEvent< HTMLImageElement > | PointerEvent
	) => {
		const { current } = imgRef;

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
