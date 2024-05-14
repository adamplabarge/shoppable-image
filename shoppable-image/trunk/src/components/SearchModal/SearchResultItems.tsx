import { FlexItem } from '@wordpress/components';
import Card from 'components/Card';
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { iPost } from 'common/types';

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
                <FlexItem key={record?.id}>
                    <Card
                        mediaId={getPostMediaId(
                            record
                        )}
                        title={getPostRenderedTitle(
                            record
                        )}
                        onSelect={() =>
                            handleOnSelect(record)
                        }
                        editable
                    />
                </FlexItem>
            ))
        }
    </>
    
)

export default SearchResultItems;