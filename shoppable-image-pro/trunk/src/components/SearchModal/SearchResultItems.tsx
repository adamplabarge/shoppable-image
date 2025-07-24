/**
 * The SearchResultItems component.
 *
 * This component is used to render the search results.
 */
import { FlexItem } from '@wordpress/components';
import Card from 'components/Card';
import { getIdFromPostMedia, getRawTitle } from 'common/utils';
import { Post } from 'common/types';

/**
 * The SearchResultItems component props.
 */
export type SearchResultItemsProps = {
	records: Post[];
	handleOnSelect: ( arg0: Post ) => void;
	postType: string;
};

export const SearchResultItems = ( {
	records,
	handleOnSelect,
	postType,
}: SearchResultItemsProps ) => (
	<>
		{ records.map( ( record: Post ) => (
			<FlexItem key={ record?.id } style={ { minHeight: '100%' } }>
				<Card
					mediaId={ getIdFromPostMedia( record ) || 0 }
					title={ getRawTitle( record ) }
					onSelect={ () => handleOnSelect( record ) }
					meta={ record?.meta }
					productType={ record?.product_type }
					postType={ postType }
					editable
				/>
			</FlexItem>
		) ) }
	</>
);
