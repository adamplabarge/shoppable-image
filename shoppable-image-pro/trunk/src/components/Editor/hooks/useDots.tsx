import { DOT } from 'common/constants';
import { Dots, Dot, ClickXY, Post } from 'common/types';

export function useDots(
	dots: Dots,
	setAttributes: ( attributes: Partial< { dots: Dots } > ) => void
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
		return { ...DOT, x, y, product_id: productId, id };
	};

	const setDotAttribute = ( data: Dots, isRemove?: boolean ) => {
		if ( Array.isArray( data ) ) {
			setAttributes( { dots: [ ...data ] } );
		} else {
			setAttributes( { dots: isRemove ? data : [ ...dots, data ] } );
		}
	};

	const removeDot = ( id: Dot[ 'id' ] ) => {
		setDotAttribute(
			dots.filter( ( dot ) => dot.id !== id ),
			true
		);
	};

	return { createNewDot, setDotAttribute, removeDot };
}
