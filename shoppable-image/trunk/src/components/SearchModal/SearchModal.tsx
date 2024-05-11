/**
 * The Search Modal component.
 * 
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
 */
import React from 'react';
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
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { iPost } from 'common/types';
import { useDebounce } from 'hooks/debounce';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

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
	disableAutoLoad?: boolean;
}

/**
 * The SearchModal component.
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
	disableAutoLoad = false,
}: iSearchModal ) {
	// The number of posts to get per page.
	// TODO: Calculate the number of posts to get based on the screen size.
	const per_page = 5; // eslint-disable-line camelcase

	// The observer target ref.
	const observerTarget = useRef( null );

	// The search results state.
	const [ searchResults, setSearchResults ] = useState< iPost[] >( [] );

	// The search value state.
	const [ searchValue, setSearchValue ] = useState( '' );

	// The loading state.
	const [ isLoading, setLoading ] = useState( false );

	// The page pagination state.
	const [ page, setPage ] = useState( 1 );

	// The no more results state.
	const [ noMoreResults, setNoMoreResults ] = useState( false );

	// The fetch error state.
	const [ fetchError, setFetchError ] = useState( '' );
	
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
	 * Handle the api fetch.
	 * 
	 * @param url The api url.
	 * @returns void
	 */
	const handleApiFetch = async ( url: string ) => {
		// Get the posts.
		apiFetch( { path:  url  } )
			.then( ( posts ) => {
				// Concatenate the search results with the posts.
				const nextPosts = [ ...searchResults, ...posts as unknown as iPost[]]
				setSearchResults( nextPosts );
				// Set bump the page.
				setPage( page + 1 );
			} )
			.catch( ( error ) => {
				// This is the error we get if there are no more results due to page bump.
				// So don't show error if this message is returned.
				if ( error.code !== 'rest_post_invalid_page_number') {
					setFetchError( error.message );
					console.error( error );
				}
				setNoMoreResults( true );
			} )
			.finally( () => {
				// Set the loading state to false.
				setLoading( false );
			} );
	}

	/**
	 * Handle the request.
	 * This function will get the posts by the request arguments.
	 */
	const search = async () => {
		// Set the loading state to true.
		setLoading( true );
		// The request arguments.
		const queryParams = {
			per_page, // eslint-disable-line camelcase
			search: searchValue,
			page: page,
			order: 'asc',
			order_by: 'menu_order',
			start: true, 
			_embed: true,
		};
		// Get the posts.
		handleApiFetch( addQueryArgs( `/wp/v2/${postType}`, queryParams ) );
	};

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
			// Set the search value.
			setSearchValue( trimmed );
			// Reset search results.
			setSearchResults( [] );
			// Reset the page.
			setPage( 1 );
		}
	};

	/**
	 * The debounced search function on change event
	 * This will make the search input field seem more responsive.
	 */
	const debouncedSearch = useDebounce( handleOnSearch, 500 );

	// The search input value useEffect.
	useEffect( () => {
		if ( searchValue ) {
			search();
			setSearchResults( [] );
		}
	}, [searchValue] )

	/**
	 * The observer effect is used to trigger the search when the observer target is in view.
	 * This is used to implement infinite scrolling.
	 */
	useEffect( () => {
		const current = observerTarget.current;
		const observer = new IntersectionObserver(
			( entries ) => {
				if ( entries[ 0 ].isIntersecting ) {
					// If the observer target is in view and not loading and there are more results.
					// Then search for more results.
					// If auto load is disabled, then only search if there is a search value.
					const autoLoad = disableAutoLoad ? Boolean(searchValue) : true;
					if ( ! isLoading && ! noMoreResults && autoLoad ) {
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
	}, [ search, isLoading, observerTarget.current, noMoreResults, searchValue ] );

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
								{ 
									searchResults.length > 0 && searchResults.map( ( post ) => {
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
									} )
								}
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

							{ 
								showNoResults && (
									<Flex style={ { justifyContent: 'center' } }>
										<div>
											{ noResults }
										</div>
									</Flex>
								)
							}

							{ 
								noMoreResults && (
									<Flex style={ { justifyContent: 'center' } }>
										<div>
											{ __( 'No more results.', 'shoppable-image' ) }
										</div>
									</Flex>
								)
							}

							{ 
								isLoading && (
									<Flex style={ { justifyContent: 'center' } }>
										<Spinner onPointerEnterCapture={() => {}} onPointerLeaveCapture={() => {}} />
									</Flex>
								)
							}	

							{
								! noMoreResults && (
									<Flex style={ { justifyContent: 'center' } }>
										<div className="observerTarget" ref={ observerTarget }></div>
									</Flex>
								)
							}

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
