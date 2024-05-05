/**
 * The PopoverCard component.
 * 
 * This component is used to display a card in the popover Card component.
 */
import { useState, useEffect } from 'react';
import Card from 'components/Card';
import { getPostMediaId, getPostRenderedTitle } from 'common/utils';
import { iPost } from 'common/types';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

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

	const [ results, setResults ] = useState< iPost[] >( [] );

	useEffect( () => {
		// The request arguments.
		const queryParams = {
			include: [ id ],
			_embed: true 
		};

		// Get the posts.
		apiFetch( { path: addQueryArgs( `/wp/v2/product`, queryParams ) } )
			.then( ( posts ) => {
				setResults( posts as unknown as iPost[] );
			} )
			.catch( ( error ) => {
				console.error( error.message );
			} )
	}, [id] );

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
