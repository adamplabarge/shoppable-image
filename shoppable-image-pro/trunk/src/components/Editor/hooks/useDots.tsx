import { useCallback } from '@wordpress/element';
import { DOT } from 'common/constants';
import { Dots, Dot, ClickXY, Post } from 'common/types';

export function useDots(
	dots: Dots,
	setAttributes: ( arg0: { dots: Dots } ) => void
) {
	const createDotIndex = () => {
		if ( ! dots.length ) {
			return 1;
		}
		return Math.max( ...dots.map( ( { id } ) => id ) ) + 1;
	};

	const createNewDot = ( clickXY: ClickXY, productId: Post[ 'id' ] ) => {
		const [ x, y ] = clickXY;
		const id = createDotIndex();
		return { ...DOT, x, y, product_id: productId, id } as Dot;
	};

	const setAttributeDots = useCallback(
		( data: Dots | Dot, isRemove?: boolean ) => {
			if ( Array.isArray( data ) ) {
				setAttributes( { dots: [ ...data ] } );
			} else if ( isRemove ) {
				const nextDots = dots.filter( ( dot ) => dot.id !== data.id );
				setAttributes( { dots: nextDots } );
			} else {
				setAttributes( { dots: [ ...dots, data ] } );
			}
		},
		[ dots ]
	);

	return { createNewDot, setAttributeDots };
}
