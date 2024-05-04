/**
 * The PopoverCard component.
 * 
 * This component is used to display a card in the popover Card component.
 */
import { useQueryWpJson } from 'hooks/useFetch';
import Card from 'components/Card';
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';

interface iPopoverCardProps {
	id: number;
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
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
}: iPopoverCardProps ) => {

	// Get the product by id.
	const requestArguments = {
		include: [ id ],
		restBase: 'product',
	};

	// ToDo: Handle error path with non 200 status codes
	const [ results = [] ] = useQueryWpJson( {
		start: true,
		...requestArguments,
	} );

	// Return null if there are no results.
	if ( results.length === 0 ) return null;

	return (
		<Card
			mediaId={ getPostMediaId( results[ 0 ] ) }
			title={ getPostRenderedTitle( results[ 0 ] ) }
			onRemove={ onRemove }
			onChange={ onChange }
			editable={ editable }
			showNoProductDataMessage={ showNoProductDataMessage }
		/>
	);
};

export default PopoverCard;
