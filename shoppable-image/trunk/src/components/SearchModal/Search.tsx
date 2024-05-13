import { useState, Suspense } from 'react'
import { SearchControl, FlexItem, Flex, Spinner } from '@wordpress/components'
import { useDebounce } from 'hooks/debounce';
import SearchHandler from './SearchHandler';
import SearchResultItems from './SearchResultItems';

const Search = ({
    placeholder,
    postType,
    handleOnSelect,
}) => {

    const [searchValue, setSearchValue] = useState('')

    const debouncedSearch = useDebounce(setSearchValue, 500);

    /**
     * The observer effect is used to trigger the search when the observer target is in view.
     * This is used to implement infinite scrolling.
     */
    // useEffect( () => {
    // 	const current = observerTarget.current;
    // 	const observer = new IntersectionObserver(
    // 		( entries ) => {
    // 			if ( entries[ 0 ].isIntersecting ) {
    // 				// If the observer target is in view and not loading and there are more results.
    // 				// Then search for more results.
    // 				// If auto load is disabled, then only search if there is a search value.
    // 				const autoLoad = disableAutoLoad ? Boolean(searchValue) : true;
    // 				if ( ! isLoading && ! noMoreResults && autoLoad ) {
    // 					search();
    // 				}
    // 			}
    // 		},
    // 		{ threshold: 1 }
    // 	);

    // 	if ( current ) {
    // 		observer.observe( current );
    // 	}

    // 	return () => {
    // 		if ( current ) {
    // 			observer.unobserve( current );
    // 		}
    // 	};
    // }, [ search, isLoading, observerTarget.current, noMoreResults, searchValue ] );

    return (
        <>
            <Flex>
                <FlexItem
                    style={{
                        width: '100%',
                        padding: '0 8px',
                    }}
                >
                    <SearchControl
                        onChange={debouncedSearch}
                        value={searchValue}
                        placeholder={placeholder}
                    />
                </FlexItem>
            </Flex>
            <Flex>
                <SearchHandler postType={postType} searchValue={searchValue} render={({ records, status, hasResolved, isResolving }) => (
                    <>
                        {
                            isResolving && !hasResolved && (
                                <FlexItem>
                                    <Spinner onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />
                                </FlexItem>
                            )
                        }
                        {
                            status === 'error' && (
                                <FlexItem>
                                    <p>Something went wrong.</p>
                                </FlexItem>
                            )
                        }
                        {
                            hasResolved && !records.length && (
                                <FlexItem>
                                    <p>No results found.</p>
                                </FlexItem>
                            )
                        }
                        {
                            hasResolved && Array.isArray(records) && (
                                <SearchResultItems records={records} handleOnSelect={handleOnSelect} />
                            )
                        }
                    </>
                )} />

            </Flex>
            {/* <Flex>
              

                {
                    ! noMoreResults && (
                        <FlexItem style={ { justifyContent: 'center' } }>
                            <div className="observerTarget" ref={ observerTarget }></div>
                        </FlexItem>
                    )
                }
            </Flex> */}
        </>
    )

}

export default Search