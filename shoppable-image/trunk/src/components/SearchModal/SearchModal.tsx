/**
 * The SelectorModal component.
 * 
 * This component is used to display a modal with a search input and a list of cards.
 */
import React, { useCallback } from 'react';
import { useState, useEffect, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	Button,
	Modal,
	Spinner,
	Flex,
	FlexItem,
	SearchControl,
} from '@wordpress/components';
import Card from 'components/Card';
import { getPosts, getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { iPost } from 'common/types';
import { useDebounce } from 'hooks/debounce';

interface iSelectorModal {
	isOpen: boolean;
	onSelect: ( arg0: iPost ) => void;
	onClose: ( arg0: boolean ) => void;
	onCancel: () => void;
	postType: string;
	title: string;
	placeholder: string;
	noResults: string;
	noPublishedPosts: string;
}

/**
 * The SelectorModal component.
 */
const SelectorModal = React.memo( function SelectorModal( {
	isOpen,
	onSelect,
	onClose,
	onCancel,
	postType,
	title,
	placeholder,
	noResults,
	noPublishedPosts,
}: iSelectorModal ) {
	// The number of posts to get per page.
	const per_page = 5; // eslint-disable-line camelcase

	// The persist ref.
	const persist = useRef< { page: number | boolean; searchValue: string } >( {
		page: 1,
		searchValue: '',
	} );

	// The observer target ref.
	const observerTarget = useRef( null );

	// The loading state.
	const [ isLoading, setIsLoadingSearch ] = useState( false );
	
	// The search results state.
	const [ searchResults, setSearchResults ] = useState< iPost[] | null >( null );
	
	// The search value state.
	const [ searchValue, setSearchValue ] = useState( '' );

	// Handle fetch error.
	const [ fetchError, setFetchError ] = useState< string | null >( null );

	// Handle no more results.
	const [ noMoreResults, setNoMoreResults ] = useState( false );

	/**
	 * Handle the close modal event.
	 */
	const handleCloseModal = () => {
		onClose( false );
	};

	/**
	 * Handle the select event.
	 */
	const handleOnSelect = ( post: iPost ) => {
		handleCloseModal();
		onSelect( post );
	};

	/**
	 * Increment the persist page.
	 */
	const incrementPersistPage = useCallback( () => {
		if ( typeof persist.current.page === 'number' )
			persist.current.page += 1;
	}, [] );

	/**
	 * Reset the persist page.
	 */
	const resetPersistPage = () => ( persist.current.page = 1 );

	/**
	 * Set the persist search value.
	 */
	const setPersistSearchValue = ( value: string ) =>
		( persist.current.searchValue = value );

	/**
	 * Handle the request.
	 */
	const handleRequest = useCallback( async (): Promise< {
		data: iPost[];
	} > => {

		// The request arguments.
		const requestArguments = {
			restBase: postType,
			per_page, // eslint-disable-line camelcase
			type: postType,
			search: persist.current.searchValue,
			page: persist.current.page,
			order: 'asc',
			order_by: 'menu_order',
		};
		
		// Get the posts.
		return getPosts( requestArguments );
	}, [ postType, persist.current.searchValue, persist.current.page ] );

	/**
	 * Search for posts.
	 */
	const search = useCallback( async () => {

		// Set the loading state.
		setIsLoadingSearch( true );

		// Get the search results.
		const res = await handleRequest();

		if (res instanceof Error) {
			persist.current.page = false;

			// Set the fetch error.
			const {
				code
			} = res as unknown as Error & { code: string };

			if (code === 'rest_post_invalid_page_number') {
				setNoMoreResults(true);
			}
			setFetchError(res.message);
		} else if (res.data.length) {

			// Set the search results.
			setSearchResults( ( results ) => [ ...(Array.isArray(results) ? results : []), ...res.data ] );

			// Increment the persist page.
			incrementPersistPage();
		} else if ( res.data.length === 0 ) {
			persist.current.page = false;

			setNoMoreResults( true );
		}

		// Set the loading state.
		setIsLoadingSearch( false );
	}, [
		setIsLoadingSearch,
		setSearchResults,
		incrementPersistPage,
		handleRequest,
	] );

	/**
	 * Handle the search event.
	 */
	const handleOnSearch = ( value = '' ) => {

		// Trim the user entered value.
		const trimmed = value.trim();

		if ( searchValue !== trimmed ) {
			
			// Reset the search results.
			setSearchResults( [] );

			// Reset the persist page.
			resetPersistPage();

			// Set the search value.
			setSearchValue( trimmed );

			// Set the persist search value.
			setPersistSearchValue( trimmed );
		}
	};

	/**
	 * The debounced search.
	 */
	const debouncedSearch = useDebounce( handleOnSearch, 500 );

	// The observer effect.
	useEffect( () => {
		const current = observerTarget.current;
		const observer = new IntersectionObserver(
			( entries ) => {
				if ( entries[ 0 ].isIntersecting ) {
					setTimeout( () => {
						if ( persist.current.page !== false && ! isLoading) {
							search();
						}
					}, 10 );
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
	}, [ search, isLoading, observerTarget.current, persist.current.page ] );

	// The effect to search when the search value is empty and the search results are empty.
	useEffect( () => {
		if ( ! searchValue && searchResults === null ) {
			search();
		}
	}, [ searchValue, searchResults, search ] );

	// Show no results.
	const showNoResults =
		Boolean( searchValue ) && Array.isArray(searchResults) && searchResults.length === 0 && ! isLoading;

	return (
		<>
			{ isOpen && (
				<Modal
					title={ title }
					onRequestClose={ onCancel }
					isFullScreen
				>
					<Flex style={ { flexDirection: 'column' } }>
						<FlexItem
							style={ {
								width: '100%',
								padding: '0 8px',
							} }
						>
							<SearchControl
								onChange={ debouncedSearch }
								value={ searchValue }
								placeholder={ placeholder }
							/>
						</FlexItem>

						{
							fetchError && (
								<FlexItem style={ { padding: '20px 0', textAlign: 'center' } }>
									{ fetchError }
								</FlexItem>
							)
						}

						<FlexItem style={ { paddingBottom: 100 } }>
							<Flex
								justify="flex-start"
								style={ {
									flexWrap: 'wrap',
									justifyContent: 'center',
									marginBottom: 200,
								} }
							>
								{ Array.isArray(searchResults) && searchResults.length > 0 && searchResults.map( ( post ) => {
									return (
										<FlexItem key={ post?.id }>
											<Card
												mediaId={ getPostMediaId(
													post
												) }
												title={ getPostRenderedTitle(
													post
												) }
												onSelect={ () =>
													handleOnSelect( post )
												}
												editable
											/>
										</FlexItem>
									);
								} ) }
							</Flex>

							{
								searchResults === null && (
									<Flex style={ { justifyContent: 'center' } }>
										<div>
											{ noPublishedPosts }
										</div>
									</Flex>
								)
							}

							{ showNoResults && (
								<Flex style={ { justifyContent: 'center' } }>
									<div>
										{ noResults }
									</div>
								</Flex>
							) }

							{ noMoreResults && (
								<Flex style={ { justifyContent: 'center' } }>
									<div>
										{ __( 'No more results', 'shoppable-image' ) }
									</div>
								</Flex>
							) }

							{ isLoading &&
								<Flex style={ { justifyContent: 'center' } }>
									<Spinner onPointerEnterCapture={() => {}} onPointerLeaveCapture={() => {}} />
								</Flex>
							}	

							<Flex style={ { justifyContent: 'center' } }>
								<div className="observerTarget" ref={ observerTarget }></div>
							</Flex>

						</FlexItem>

						<FlexItem
							style={ {
								position: 'fixed',
								bottom: 0,
								right: 0,
								padding: '20px 40px',
								backgroundColor: '#FFF',
								borderTop: '1px solid #dddddd',
								width: '100%',
								textAlign: 'right',
							} }
						>
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onCancel }
								>
									{ __( 'Cancel', 'shoppable-image' ) }
								</Button>
							</FlexItem>
						</FlexItem>
					</Flex>
				</Modal>
			) }
		</>
	);
} );

export default SelectorModal;
