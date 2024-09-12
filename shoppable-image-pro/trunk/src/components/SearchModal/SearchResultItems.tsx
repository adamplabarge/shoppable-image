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
};

/**
 * The SearchResultItems component.
 * @param root0
 * @param root0.records
 * @param root0.handleOnSelect
 */
export const SearchResultItems = ( {
	records,
	handleOnSelect,
}: SearchResultItemsProps ) => (
	<>
		{ records.map( ( record: Post ) => (
			<FlexItem key={ record?.id } style={ { minHeight: '100%' } }>
				<Card
					mediaId={ getIdFromPostMedia( record ) || 0 }
					title={ getRawTitle( record ) }
					onSelect={ () => handleOnSelect( record ) }
					editable
				/>
			</FlexItem>
		) ) }
	</>
);
