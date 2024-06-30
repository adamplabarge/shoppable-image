/**
 * Search component.
 * 
 * The Search component is used to search for posts, products.
 */
import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { SearchControl, FlexItem, Flex, Spinner } from '@wordpress/components';
import { useDebounce } from 'hooks/debounce';
import SearchHandler from './SearchHandler';
import SearchResultItems from './SearchResultItems';

/**
 * The Search component props.
 */
interface iSearch {
	placeholder: string;
	postType: string;
	handleOnSelect: ( arg0: any ) => void;
	autoload?: boolean;
}

/**
 * The Search component.
 */
const Search = ( { placeholder, postType, handleOnSelect, autoload }: iSearch ) => {
	// The search value state.
	const [ searchValue, setSearchValue ] = useState( '' );

	// The debounced search value.
	const debouncedSearch = useDebounce( setSearchValue, 500 );

	return (
		<>
			<Flex>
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
			</Flex>
			<Flex
				style={ {
					justifyContent: 'center',
				}}
			>
				<FlexItem>
					<SearchHandler
						postType={ postType }
						searchValue={ searchValue }
						autoload={ autoload }
						render={ ( {
							records,
							status,
							hasResolved,
							isResolving,
							Observer,
						} ) => (
							<>
								{ status === 'ERROR' && (
									<Flex>
										<FlexItem>
											<p>
												{ __( 'Something went wrong.',
												'wpplugz-shoppable-image' ) }
											</p>
										</FlexItem>
									</Flex>
								) }
								<Flex
									style={ {
										flexWrap: 'wrap',
										justifyContent: 'center',
										alignItems: 'stretch',
									} }
								>
									{ Array.isArray( records ) &&
										records.length > 0 && (
											<SearchResultItems
												records={ records }
												handleOnSelect={
													handleOnSelect
												}
											/>
										) }
								</Flex>
								{ isResolving && ! hasResolved && (
									<Flex
										style={ {
											justifyContent: 'center',
											marginTop: 20,
											width: '100%',
										} }
									>
										<FlexItem>
											<Spinner
												onPointerEnterCapture={
													undefined
												}
												onPointerLeaveCapture={
													undefined
												}
											/>
										</FlexItem>
									</Flex>
								) }
								<div style={ { height: 200 } }></div>
								{ Observer }
							</>
						) }
					/>
				</FlexItem>
			</Flex>
		</>
	);
};

export default Search;
