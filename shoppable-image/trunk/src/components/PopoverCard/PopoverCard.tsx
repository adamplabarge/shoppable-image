import { useGetWpJson } from 'hooks/useFetch';
import Card from 'components/Card';
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';

interface iPopoverCardProps {
	id: number;
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
}

const PopoverCard = ( {
	id = 0,
	onRemove,
	onChange,
	editable = false,
}: iPopoverCardProps ) => {
	const requestArguments = {
		include: [ id ],
		restBase: 'product',
	};
	// ToDo: Handle error path with non 200 status codes
	const [ results = [] ] = useGetWpJson( {
		start: true,
		...requestArguments,
	} );

	if ( results.length === 0 ) return null;

	return (
		<Card
			mediaId={ getPostMediaId( results[ 0 ] ) }
			title={ getPostRenderedTitle( results[ 0 ] ) }
			onRemove={ onRemove }
			onChange={ onChange }
			editable={ editable }
		/>
	);
};

export default PopoverCard;
