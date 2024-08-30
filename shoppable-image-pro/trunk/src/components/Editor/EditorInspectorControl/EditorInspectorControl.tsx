import { InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	PanelRow,
	SelectControl,
	ColorPicker,
	/* eslint-disable @wordpress/no-unsafe-wp-apis */
	__experimentalText as Text,
	Panel,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Dot } from 'common/types';

type EditorInspectorControlProps = {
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

export const EditorInspectorControl = ( {
	dot,
	onChangeDot,
}: EditorInspectorControlProps ) => {
	const { dotColor, iconColor, dotShape, iconShape } = dot;

	const updateDotAttribute = ( attribute: Partial< Dot > ) => {
		onChangeDot( { ...dot, ...attribute } );
	};

	return [
		<InspectorControls key="dot-editor">
			<Panel>
				<PanelBody
					title={ __(
						'Dot Settings',
						'wpplugz-shoppable-image-pro'
					) }
					initialOpen={ true }
				>
					<PanelRow>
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
							oldHue={ '#000000' }
							className=""
						/>
					</PanelRow>
					<PanelRow>
						<Text as="label" htmlFor="icon-color">
							{ __(
								'Icon Color',
								'wpplugz-shoppable-image-pro'
							) }
						</Text>
						<ColorPicker
							id="icon-color"
							color={ iconColor }
							onChangeComplete={ ( value ) =>
								updateDotAttribute( { iconColor: value } )
							}
							disableAlpha
							oldHue={ '#000000' }
							className=""
						/>
					</PanelRow>
					<PanelRow>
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
					</PanelRow>
					<PanelRow>
						<Text as="label" htmlFor="icon-shape">
							{ __(
								'Icon Shape',
								'wpplugz-shoppable-image-pro'
							) }
						</Text>
						<SelectControl
							id="icon-shape"
							label={ __(
								'Icon Shape',
								'wpplugz-shoppable-image-pro'
							) }
							value={ iconShape }
							options={ iconShapes }
							onChange={ ( value ) =>
								updateDotAttribute( { iconShape: value } )
							}
						/>
					</PanelRow>
				</PanelBody>
			</Panel>
		</InspectorControls>,
	];
};
