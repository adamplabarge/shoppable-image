import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { SearchControl, FlexItem, Flex, Spinner } from '@wordpress/components';
import { useDebounce } from 'hooks/debounce';
import SearchHandler from './SearchHandler';
import SearchResultItems from './SearchResultItems';

const Search = ( { placeholder, postType, handleOnSelect } ) => {
	const [ searchValue, setSearchValue ] = useState( '' );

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
                } }
            >
				<FlexItem>
					<SearchHandler
						postType={ postType }
						searchValue={ searchValue }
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
                                                __( 'Something went wrong.',
                                                'wpplugz' )
                                            </p>
                                        </FlexItem>
                                    </Flex>
								) }
                                <Flex
                                    style={ {
                                        flexWrap: 'wrap',
                                        justifyContent: 'center',
                                    } }
                                >
                                    { Array.isArray( records ) &&
                                        records.length > 0 && (
                                            <SearchResultItems
                                                records={ records }
                                                handleOnSelect={ handleOnSelect }
                                            />
                                        ) 
                                    }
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
                                                onPointerEnterCapture={ undefined }
                                                onPointerLeaveCapture={ undefined }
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
