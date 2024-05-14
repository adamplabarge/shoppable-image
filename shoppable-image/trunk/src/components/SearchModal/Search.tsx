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
                <SearchHandler postType={postType} searchValue={searchValue} render={({ records, status, hasResolved, isResolving, Observer }) => (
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
                        {
                            Observer
                        }
                    </>
                )} />

            </Flex>

        </>
    )

}

export default Search