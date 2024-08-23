import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl, ColorPicker } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Dot } from './types'; // Adjust the path accordingly

type InspectorProps = {
	dot: Dot;
	onChangeDot: (updatedDot: Dot) => void;
};

const dotShapes = [
	{ label: __('Circle', 'your-text-domain'), value: 'circle' },
	{ label: __('Square', 'your-text-domain'), value: 'square' },
	// Add more shapes as needed
];

const iconShapes = [
	{ label: __('Plus', 'your-text-domain'), value: 'plus' },
	{ label: __('Arrow', 'your-text-domain'), value: 'arrow' },
	// Add more shapes as needed
];

const DotInspectorControls = ({ dot, onChangeDot }: InspectorProps) => {
	const { dotColor, iconColor, dotShape, iconShape } = dot;

	const updateDotAttribute = (attribute: Partial<Dot>) => {
		onChangeDot({ ...dot, ...attribute });
	};

	return (
		<InspectorControls>
			<PanelBody title={__('Dot Settings', 'your-text-domain')} initialOpen={true}>
				<ColorPicker
					color={dotColor}
					onChangeComplete={(value) => updateDotAttribute({ dotColor: value.hex })}
					label={__('Dot Color', 'your-text-domain')}
					disableAlpha
				/>
				<ColorPicker
					color={iconColor}
					onChangeComplete={(value) => updateDotAttribute({ iconColor: value.hex })}
					label={__('Icon Color', 'your-text-domain')}
					disableAlpha
				/>
				<SelectControl
					label={__('Dot Shape', 'your-text-domain')}
					value={dotShape}
					options={dotShapes}
					onChange={(value) => updateDotAttribute({ dotShape: value })}
				/>
				<SelectControl
					label={__('Icon Shape', 'your-text-domain')}
					value={iconShape}
					options={iconShapes}
					onChange={(value) => updateDotAttribute({ iconShape: value })}
				/>
			</PanelBody>
		</InspectorControls>
	);
};

export default DotInspectorControls;
