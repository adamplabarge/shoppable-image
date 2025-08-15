/**
 * SearchHandler component.
 *
 * The SearchHandler component is used to fetch the records from the API.
 */
import { useRef, useEffect, useState, useMemo } from '@wordpress/element';
import { useEntityRecords } from '@wordpress/core-data';
import { POSTS_PER_PAGE } from 'common/constants';
import type { WP_REST_API_Posts } from 'wp-types';

/**
 * The SearchHandler component props.
 */

export type Render = {
	records: WP_REST_API_Posts[] | never[];
	status: string;
	isResolving: boolean;
	hasResolved: boolean;
	Observer: JSX.Element;
};

export type SearchHandlerProps = {
	postType: string;
	searchValue: string;
	render: ( arg0: Render ) => React.ReactNode;
	autoload?: boolean;
};

export const SearchHandler = ( {
	postType,
	searchValue,
	render,
	autoload = false,
}: SearchHandlerProps ) => {
	// The observer target is used to trigger the search when the observer target is in view.
	const observerTarget = useRef( null );

	// Page state is used to trigger the search when the observer target is in view.
	const [ page, setPage ] = useState( 1 );

	// The recordsRef is used to store the records from the API.
	const [ allRecords, setAllRecords ] = useState<
		WP_REST_API_Posts[] | never[]
	>( [] );

	// The prevSearch is used to store the previous search value.
	const prevSearch = useRef( searchValue );

	// The useEffect hook is used to reset the page and records when the search value changes.
	useEffect( () => {
		if ( searchValue !== prevSearch.current ) {
			setPage( 1 );
			setAllRecords( [] );
			prevSearch.current = searchValue;
		}
	}, [ searchValue, prevSearch.current ] );

	// The query object is used to fetch the records from the API.
	const query = useMemo( () => {
		if ( searchValue ) {
			return {
				// DON'T USE search param and search by name and sku seem to work fine.
				// search: searchValue,
				_embed: true,
				per_page: POSTS_PER_PAGE,
				page,
				...( postType === 'product' && {
					meta_key: '_sku',
					meta_value: searchValue,
				} ),
			};
		}
	}, [ searchValue, page, postType ] );

	// The options object is used to enable or disable the search.
	const options = useMemo(
		() => ( {
			enabled: Boolean( searchValue ) || autoload,
		} ),
		[ searchValue, autoload ]
	);

	// The useEntityRecords hook is used to fetch the records from the API.
	const { hasResolved, isResolving, records, status, totalPages } =
		useEntityRecords< WP_REST_API_Posts >(
			'postType',
			postType,
			query,
			options
		);

	// The useEffect hook is used to store the records from the API.
	useEffect( () => {
		if ( Array.isArray( records ) && records.length ) {
			if ( searchValue === '' ) {
				setAllRecords( [] );
				setPage( 1 );
				prevSearch.current = searchValue;
			} else if ( prevSearch.current !== searchValue ) {
				setAllRecords( records );
				prevSearch.current = searchValue;
			} else {
				// If the search value is the same, append the new records to the existing ones.
				setAllRecords(
					( prevRecords ) =>
						[ ...prevRecords, ...records ] as WP_REST_API_Posts[]
				);
			}
		}
	}, [ records, searchValue, prevSearch.current ] );

	/**
	 * The observer effect is used to trigger the search when the observer target is in view.
	 * This is used to implement infinite scrolling.
	 */
	useEffect( () => {
		const current = observerTarget.current;
		const observer = new IntersectionObserver(
			( entries ) => {
				if ( entries[ 0 ].isIntersecting ) {
					if (
						searchValue &&
						! [ 'IDLE', 'RESOLVING' ].includes( status ) &&
						totalPages &&
						page < totalPages
					) {
						setPage( page + 1 );
					}
				}
			},
			{ threshold: 1 }
		);

		if ( current ) {
			observer.observe( current );
		}

		return () => {
			if ( current ) {
				observer.unobserve( current );
			}
		};
	}, [ page, searchValue, status, totalPages ] );

	// The Observer component is used to trigger the search when the observer target is in view.
	const Observer = (
		<div className="observerTarget" ref={ observerTarget }></div>
	);

	// The render function is used to render the search results.
	return render( {
		records: allRecords,
		status,
		isResolving,
		hasResolved,
		Observer,
	} );
};
