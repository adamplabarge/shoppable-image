/**
 * The Search Modal component.
 * 
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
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

// The interface for the SearchModal component.
interface iSearchModal {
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
 * The component.
 */
const SearchModal = React.memo( function SearchModal( {
	isOpen,
	onSelect,
	onClose,
	onCancel,
	postType,
	title,
	placeholder,
	noResults,
	noPublishedPosts,
}: iSearchModal ) {
	
	// The number of posts to get per page.
	// TODO: Calculate the number of posts to get based on the screen size.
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
	 * 
	 * @returns void
	 */
	const handleCloseModal = () => {
		onClose( false );
	};

	/**
	 * Handle the select post from modal event.
	 * 
	 * @param post The selected post.
	 * @returns void
	 */
	const handleOnSelect = ( post: iPost ) => {
		handleCloseModal();
		onSelect( post );
	};

	/**
	 * Increment the pagination persist page.
	 * 
	 * @returns void
	 */
	const incrementPersistPage = useCallback( () => {
		if ( typeof persist.current.page === 'number' )
			persist.current.page += 1;
	}, [] );

	/**
	 * Reset the persist pagination page number.
	 * 
	 * @returns void
	 */
	const resetPersistPage = () => ( persist.current.page = 1 );

	/**
	 * Set the persist search value.
	 * We want to persist the search value?? Why??
	 * 
	 * @returns void
	 */
	const setPersistSearchValue = ( value: string ) =>
		( persist.current.searchValue = value );

	/**
	 * Handle the request.
	 * This function will get the posts by the request arguments.
	 * 
	 * @returns Promise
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
	 * Handle the actual search fucntionality.
	 * This function will get the search results.
	 * It will also handle the no more results and the 'rest_post_invalid_page_number' error.
	 * It will also handle the fetch error.
	 * TODO: This function is doing too much. It should be broken down into smaller functions.
	 * 
	 * @returns void
	 */
	const search = useCallback( async () => {

		// Set the loading state.
		setIsLoadingSearch( true );

		// Get the search results.
		const res = await handleRequest();

		if (res instanceof Error) {
			// This will stop the search from running again.
			persist.current.page = false;

			// Get the error code.
			const {
				code
			} = res as unknown as Error & { code: string };

			// Handle the invalid page number error. Also known as no more results.
			if (code === 'rest_post_invalid_page_number') {
				// Handle no more results.
				setNoMoreResults(true);
			} else {
				// Set the fetch error.
				setFetchError(res.message);
			}

		} else if (res.data.length) {

			// Set the search results.
			setSearchResults( ( results ) => [ ...(Array.isArray(results) ? results : []), ...res.data ] );

			// Increment the persist page.
			incrementPersistPage();

			// Clear any set fetch error.
			setFetchError( null );

		} else if ( res.data.length === 0 ) {
			// This will stop the search from running again.
			persist.current.page = false;
			
			// Handle no more results.
			setNoMoreResults( true );

			// Clear any set fetch error.
			setFetchError( null );
		}

		// Finally, set the loading state to false.
		setIsLoadingSearch( false );

	}, [
		setIsLoadingSearch,
		setSearchResults,
		incrementPersistPage,
		handleRequest,
	] );

	/**
	 * Handle the search event.
	 * 
	 * @param value The search value.
	 * @returns void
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
	 * The debounced search function on change event
	 * This will make the search input field seem more responsive.
	 */
	const debouncedSearch = useDebounce( handleOnSearch, 500 );

	/**
	 * The observer effect is used to trigger the search when the observer target is in view.
	 * This is used to implement infinite scrolling.
	 */
	useEffect( () => {
		const current = observerTarget.current;
		const observer = new IntersectionObserver(
			( entries ) => {
				if ( entries[ 0 ].isIntersecting ) {
					// If the persist page is not false and the loading state is false, then search.
					if ( persist.current.page !== false && ! isLoading) {
						search();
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
	}, [ search, isLoading, observerTarget.current, persist.current.page ] );

	/**
	 * The effect to trigger the search when the modal is opened.
	 * This should only run once when the modal is opened.
	 */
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

export default SearchModal;
