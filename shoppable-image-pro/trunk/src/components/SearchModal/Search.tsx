/**
 * Search component.
 *
 * The Search component is used to search for posts, products.
 */
import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { SearchControl, FlexItem, Flex, Spinner } from '@wordpress/components';
import { useDebounce } from 'hooks/debounce';
import { SearchHandler } from './SearchHandler';
import { SearchResultItems } from './SearchResultItems';
import { useScriptVersion } from 'hooks/useScriptVersion';
import { Post } from 'common/types';

export type OnSearchSelectFn = ( arg0: Post ) => void;

/**
 * The Search component props.
 */
export type SearchProps = {
	placeholder: string;
	postType: string;
	onSelect: OnSearchSelectFn;
	autoload?: boolean;
};

// The minimum version to use the debounce.
const MIN_VERSION_DEBOUNCE = '6.5.5';

/**
 * The Search component.
 * @param root0
 * @param root0.placeholder
 * @param root0.postType
 * @param root0.onSelect
 * @param root0.autoload
 */
export const Search = ( {
	placeholder,
	postType,
	onSelect,
	autoload,
}: SearchProps ) => {
	// The search value state.
	const [ searchValue, setSearchValue ] = useState( '' );

	// The debounced search value.
	const debouncedSearch = useDebounce( setSearchValue, 500 );

	// The script version.
	const scriptVersion = useScriptVersion( 'wp-api-js' );

	// For some versions, the debounce doesn't work. In that case, we use the normal search handler.
	const searchHandler =
		MIN_VERSION_DEBOUNCE <= ( scriptVersion as string )
			? debouncedSearch
			: setSearchValue;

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
						onChange={ searchHandler }
						value={ searchValue }
						placeholder={ placeholder }
					/>
				</FlexItem>
			</Flex>
			<Flex
				style={ {
					justifyContent: 'center',
				} }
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
												{ __(
													'Something went wrong.',
													'wpplugz-shoppable-image-pro'
												) }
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
												records={ records as Post[] }
												handleOnSelect={
													onSelect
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
											<Spinner />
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