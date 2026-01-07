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
	onRemove?: () => void;
	onEdit?: () => void;
	editable: boolean;
	postType: string;
};

const PopoverCard = ( {
	id = 0,
	onRemove,
	onEdit,
	editable = false,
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
			onEdit={ onEdit }
			editable={ editable }
			meta={ ( record as Post ).meta }
			postType={ postType }
		/>
	);
};

export default PopoverCard;
