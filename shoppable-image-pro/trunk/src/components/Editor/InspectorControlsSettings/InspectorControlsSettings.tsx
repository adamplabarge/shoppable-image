import React from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, CheckboxControl } from '@wordpress/components';
import { EditorBlockAttributes } from '../../../editor-block';

type EditorProps = {
	attributes: EditorBlockAttributes;
	setAttributes: ( attributes: Record< string, any > ) => void;
};

export const InspectorControlsSettings: React.FC< EditorProps > = ( {
	attributes,
	setAttributes,
} ) => {
	const handleShowProductsInModal = ( value: boolean ) => {
		setAttributes( {
			use_modal: value,
		} );
	};

	return (
		<InspectorControls>
			<PanelBody title="Shoppable Image Settings" initialOpen={ true }>
				<CheckboxControl
					label="Open Product List in Modal"
					checked={ attributes.use_modal }
					onChange={ handleShowProductsInModal }
				/>
			</PanelBody>
		</InspectorControls>
	);
};
