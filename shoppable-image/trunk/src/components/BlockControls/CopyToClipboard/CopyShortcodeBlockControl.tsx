import { copy } from '@wordpress/icons';
import { ToolbarButton } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { copyTextToClipboard } from './copyTextToClipboard';
import { useState } from '@wordpress/element';

export const CopyShortCodeBlockControl = ( { postId }: { postId: number } ) => {
	const [ copied, setCopied ] = useState( false );

	const shortcode = `[wpplugz-shoppable-image id="${ postId }"]`;

	const handleCopy = async () => {
		const success = await copyTextToClipboard( shortcode );
		if ( success ) {
			setCopied( true );
			setTimeout( () => setCopied( false ), 2000 );
		}
	};

	return (
		<ToolbarButton
			icon={ copy }
			label={
				copied
					? __( 'Copied!', 'wpplugz-shoppable-image' )
					: __( 'Copy Shortcode', 'wpplugz-shoppable-image' )
			}
			onClick={ handleCopy }
		/>
	);
};
