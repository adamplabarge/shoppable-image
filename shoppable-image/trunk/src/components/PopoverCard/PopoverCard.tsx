/**
 * The PopoverCard component.
 * 
 * This component is used to display a card in the popover Card component.
 */
import { useMemo } from 'react';
import Card from 'components/Card';
import { getPostRenderedTitle } from 'common/utils';
import { useEntityRecord } from '@wordpress/core-data';
import { Spinner } from '@wordpress/components';
import { iPost } from 'common/types';
interface iPopoverCardProps {
	id: number;
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
	postType: string;
}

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
}: iPopoverCardProps ) => {

	const { record, isResolving  } =
		useEntityRecord( 'postType', postType, id );

	if (isResolving || !record) {
		return <Spinner onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />;
	}

	return (
		<Card
			mediaId={(record as iPost).featured_media as number}
			title={getPostRenderedTitle(record as iPost)}
			onRemove={onRemove}
			onChange={onChange}
			editable={editable}
			showNoProductDataMessage={showNoProductDataMessage}
		/>
	);
};

export default PopoverCard;
