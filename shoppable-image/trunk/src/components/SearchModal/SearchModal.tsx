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
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { useQueryWpJson, iUseWpJson } from 'hooks/useFetch';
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

	// The observer target ref.
	const observerTarget = useRef( null );
	
	// The search value state.
	const [ searchValue, setSearchValue ] = useState( '' );

	// Handle fetch error.
	const [ fetchError, setFetchError ] = useState< string | null >( null );

	// Handle no more results.
	const [ noMoreResults, setNoMoreResults ] = useState( false );

	// Search request arguments.
	const [ requestArguments, setRequestArguments ] = useState< iUseWpJson >( { restBase: false, start: false } );

	// The search results state and isLoading state.
	const [ result, isLoading, statusCode ] = useQueryWpJson(requestArguments);
	
	const [ searchResults, setSearchResults ] = useState< iPost[] >( [] );

	useEffect( () => {
		if ( statusCode === 403 && result.length === 0) {
			setNoMoreResults(true)
		} else if (statusCode === 200) {
			setSearchResults([...searchResults, ...result]);
		} else if (statusCode !== 200 && statusCode !== -1) {
			setFetchError( __( 'Oops, something has gone wrong. Error fetching data.', 'shoppable-image' ) );
		}
	}, [ result, statusCode ] );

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
	 * Handle the request.
	 * This function will get the posts by the request arguments.
	 * 
	 * @returns Promise
	 */
	const search = async (page = 0) => {
		// The request arguments.
		const args = {
			restBase: postType,
			per_page, // eslint-disable-line camelcase
			type: postType,
			search: searchValue,
			page: page ? page : requestArguments.page ? requestArguments.page + 1 : 1,
			order: 'asc',
			order_by: 'menu_order',
			start: true, 
		};
	
		// Get the posts.
		setRequestArguments( args );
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
			search(1)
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
					if ( ! isLoading) {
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
	}, [ search, isLoading, observerTarget.current ] );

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
