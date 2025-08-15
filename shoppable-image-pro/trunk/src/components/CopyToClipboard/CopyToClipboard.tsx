import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

// CopyToClipboard component props
type CopyToClipboardProps = {
	text: string;
};

// CopyToClipboard component
const CopyToClipboard = ( { text }: CopyToClipboardProps ) => {
	// State to manage copied state
	const [ copied, setCopied ] = useState( false );

	// Function to handle copy to clipboard
	const handleCopy = () => {
		navigator.clipboard.writeText( text );
		setCopied( true );
		setTimeout( () => setCopied( false ), 2000 ); // Reset copied state after 2 seconds
	};

	return (
		<button
			style={ {
				color: 'var(--wp-admin-theme-color, #3858e9)',
				cursor: 'pointer',
				background: 'none',
				border: 'none',
				padding: 0,
				fontSize: 'inherit',
				textDecoration: 'underline',
			} }
			onClick={ handleCopy }
		>
			{ copied
				? __( 'Copied!', 'wpplugz-shoppable-image-pro' )
				: __( 'Copy to Clipboard', 'wpplugz-shoppable-image-pro' ) }
		</button>
	);
};

export default CopyToClipboard;
