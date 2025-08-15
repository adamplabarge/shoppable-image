import { useEffect } from '@wordpress/element';
import { useEntityRecords } from '@wordpress/core-data';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { Post, Dot } from 'common/types';

// Fech the product data if it's not already loaded
export const useFetchProduct = (
	selectedProduct: Post | null,
	editingDot: Dot | null,
	setUpdatedDot: ( updatedDot: Dot | null ) => void
) => {
	const productId = editingDot?.product_id;

	const query = {
		per_page: 1,
		include: productId ? [ productId ] : [],
	};

	const request = useEntityRecords< Post >(
		'postType',
		WOO_COMMERCE_POST_TYPE,
		query
	);

	// Check if we have a product record and update the updatedDot state
	useEffect( () => {
		if (
			editingDot &&
			! selectedProduct &&
			request.records &&
			request.records.length > 0
		) {
			const product = request.records[ 0 ];
			setUpdatedDot( {
				...editingDot!,
				description:
					editingDot?.description || product?.excerpt?.raw || '',
			} );
		}
	}, [ selectedProduct, request.records, setUpdatedDot ] );
};

export default useFetchProduct;
