/**
 * The PopoverCard component.
 *
 * This component is used to display a card in the popover Card component.
 */
import Card from 'components/Card';
import { getRawTitle } from 'common/utils';
import { useEntityRecord } from '@wordpress/core-data';
import { Spinner } from '@wordpress/components';
import { Post } from 'common/types';

type PopoverCardProps = {
	id: number;
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
	postType: string;
};

/**
 * The PopoverCard component.
 */
const PopoverCard = ( {
	id = 0,
	onRemove,
	onChange,
	editable = false,
	showNoProductDataMessage = false,
	postType,
}: PopoverCardProps ) => {
	const { record, isResolving } = useEntityRecord( 'postType', postType, id );

	if ( isResolving || ! record ) {
		return <Spinner />;
	}

	return (
		<Card
			mediaId={ ( record as Post ).featured_media as number }
			title={ getRawTitle( record as Post ) }
			onRemove={ onRemove }
			onChange={ onChange }
			editable={ editable }
			showNoProductDataMessage={ showNoProductDataMessage }
		/>
	);
};

export default PopoverCard;
