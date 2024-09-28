import { useReducer } from 'react';
import { ClickXY } from 'common/types';
import { reducer, initialState } from '../EditorContext/reducer';

export function useImageCoordinates(
	imgRef: React.RefObject< HTMLImageElement >
) {
	const [__, dispatch] = useReducer(reducer, initialState);

	const captureClickXY = (
		e: React.MouseEvent< HTMLImageElement > | PointerEvent
	) => {
		const { current } = imgRef;

		if ( current ) {
			const rect = current.getBoundingClientRect();
			const offsetX = e.pageX - rect.left;
			const offsetY = e.pageY - rect.top;
			const xy = [ offsetX / rect.width, offsetY / rect.height ] as ClickXY;
			dispatch( { type: 'SET_CLICK_XY', payload: xy } );
		} else {
			resetClickXY();
		}
	};

	const resetClickXY = () => {
		const xy = [ 0, 0 ] as ClickXY;
		dispatch( { type: 'SET_CLICK_XY', payload: xy } );
	};

	return { captureClickXY, resetClickXY };
}
