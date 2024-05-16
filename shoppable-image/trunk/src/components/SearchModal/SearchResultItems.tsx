/**
 * The SearchResultItems component.
 * 
 * This component is used to render the search results.
 */
import { FlexItem } from '@wordpress/components';
import Card from 'components/Card';
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { iPost } from 'common/types';

/**
 * The SearchResultItems component props.
 */
interface iSearchResultItems {
    records: iPost[];
    handleOnSelect: ( arg0: iPost ) => void;
}

/**
 * The SearchResultItems component.
 */
const SearchResultItems = ({ records, handleOnSelect }: iSearchResultItems) => (
    <>
        {
            records.map((record: iPost) => (
                <FlexItem key={record?.id} style={{minHeight: '100%'}}>
                    <Card
                        mediaId={getPostMediaId(record) || 0}
                        title={getPostRenderedTitle(record)}
                        onSelect={() => handleOnSelect(record)}
                        editable
                    />
                </FlexItem>
            ))
        }
    </>
    
)

export default SearchResultItems;