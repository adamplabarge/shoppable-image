import { InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ColorPicker,
	/* eslint-disable @wordpress/no-unsafe-wp-apis */
	__experimentalText as Text,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Dot } from 'common/types';

type InspectorProps = {
	dot: Dot;
	onChangeDot: ( updatedDot: Dot ) => void;
};

const dotShapes = [
	{ label: __( 'Circle', 'wpplugz-shoppable-image-pro' ), value: 'circle' },
	{ label: __( 'Square', 'wpplugz-shoppable-image-pro' ), value: 'square' },
	// Add more shapes as needed
];

const iconShapes = [
	{ label: __( 'Plus', 'wpplugz-shoppable-image-pro' ), value: 'plus' },
	{ label: __( 'Arrow', 'wpplugz-shoppable-image-pro' ), value: 'arrow' },
	// Add more shapes as needed
];

export const DotInspectorControls = ( {
	dot,
	onChangeDot,
}: InspectorProps ) => {
	const { dotColor, iconColor, dotShape, iconShape } = dot;

	const updateDotAttribute = ( attribute: Partial< Dot > ) => {
		onChangeDot( { ...dot, ...attribute } );
	};

	return (
		<InspectorControls>
			<PanelBody
				title={ __( 'Dot Settings', 'wpplugz-shoppable-image-pro' ) }
				initialOpen={ true }
			>
				<Text as="label" htmlFor="dot-color">
					{ __( 'Dot Color', 'wpplugz-shoppable-image-pro' ) }
				</Text>
				<ColorPicker
					id="dot-color"
					color={ dotColor }
					onChangeComplete={ ( value ) =>
						updateDotAttribute( { dotColor: value } )
					}
					disableAlpha
				/>
				<Text as="label" htmlFor="icon-color">
					{ __( 'Icon Color', 'wpplugz-shoppable-image-pro' ) }
				</Text>
				<ColorPicker
					id="icon-color"
					color={ iconColor }
					onChangeComplete={ ( value ) =>
						updateDotAttribute( { iconColor: value } )
					}
					disableAlpha
				/>
				<Text as="label" htmlFor="dot-shape">
					{ __( 'Dot Shape', 'wpplugz-shoppable-image-pro' ) }
				</Text>
				<SelectControl
					id="dot-shape"
					value={ dotShape }
					options={ dotShapes }
					onChange={ ( value ) =>
						updateDotAttribute( { dotShape: value } )
					}
				/>
				<Text as="label" htmlFor="icon-shape">
					{ __( 'Icon Shape', 'wpplugz-shoppable-image-pro' ) }
				</Text>
				<SelectControl
					id="icon-shape"
					label={ __( 'Icon Shape', 'wpplugz-shoppable-image-pro' ) }
					value={ iconShape }
					options={ iconShapes }
					onChange={ ( value ) =>
						updateDotAttribute( { iconShape: value } )
					}
				/>
			</PanelBody>
		</InspectorControls>
	);
};

export default DotInspectorControls;
