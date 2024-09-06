// DotEditor.tsx
import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, FlexItem, ColorPicker, RadioControl } from '@wordpress/components';
import { Dot } from 'common/types';

export type EditDotProps = {
	dot: Dot;
	onDotChange: (dot: Dot) => void;
};

export const EditDot: React.FC<EditDotProps> = ({ dot, onDotChange }) => {
	const updateDotColor = (color: Dot['dotColor']) => {
		onDotChange({ ...dot, dotColor: color });
	};

	const updateIconColor = (color: Dot['iconColor']) => {
		onDotChange({ ...dot, iconColor: color });
	};

	const updateDotShape = (shape: string) => {
		onDotChange({ ...dot, dotShape: shape });
	};

	const updateIconShape = (shape: string) => {
		onDotChange({ ...dot, iconShape: shape });
	};

	return (
		<Flex direction="row" style={{ gap: '16px' }}>
			<FlexItem style={{ flex: '1' }}>
				<Flex direction="column" style={{ gap: '16px' }}>
					<h2>{__('Dot Type', 'wpplugz-shoppable-image-pro')}</h2>
					<RadioControl
						selected={dot.dotShape || 'circle'}
						options={[
							{ label: 'Circle', value: 'circle' },
							{ label: 'Square', value: 'square' },
							{ label: 'Diamond', value: 'diamond' },
						]}
						onChange={updateDotShape}
					/>
					<h2>{__('Dot Color', 'wpplugz-shoppable-image-pro')}</h2>
					<ColorPicker
						color={dot.dotColor as string || '#ffffff'}
						onChange={updateDotColor}
						enableAlpha
					/>
				</Flex>
			</FlexItem>
			<FlexItem style={{ flex: '1' }}>
				<Flex direction="column" style={{ gap: '16px' }}>
					<h2>{__('Icon Type', 'wpplugz-shoppable-image-pro')}</h2>
					<RadioControl
						selected={dot.iconShape || 'icon-point'}
						options={[
							{ label: 'Point', value: 'icon-point' },
							{ label: 'Plus', value: 'icon-plus' },
							{ label: 'X', value: 'icon-x' },
							{ label: 'Star', value: 'icon-star' },
							{ label: 'Heart', value: 'icon-heart' },
						]}
						onChange={updateIconShape}
					/>
					<h2>{__('Icon Color', 'wpplugz-shoppable-image-pro')}</h2>
					<ColorPicker
						color={dot.iconColor as string || '#000000'}
						onChange={updateIconColor}
						enableAlpha
					/>
				</Flex>
			</FlexItem>
		</Flex>
	);
};