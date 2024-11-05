import React from 'react';
import { __ } from '@wordpress/i18n';
import {
	Flex,
	FlexItem,
	ColorPicker,
	RadioControl,
	TextControl,
	CheckboxControl
} from '@wordpress/components';
import { Dot } from 'common/types';
import { EditingDot } from '../EditDot';

export type EditDotProps = {
	dot: EditingDot;
	onDotChange: (dot: EditingDot) => void;
};

export const EditDotForm: React.FC<EditDotProps> = ({ dot, onDotChange }) => {
	const updateDotColor = (color: Dot['dot_color']) => {
		onDotChange({ ...dot, dot_color: color });
	};

	const updateIconColor = (color: Dot['icon_color']) => {
		onDotChange({ ...dot, icon_color: color });
	};

	const updateDotType = (type: Dot['dot_type']) => {
		onDotChange({ ...dot, dot_type: type });
	};

	const updateIconType = (type: Dot['icon_type']) => {
		onDotChange({ ...dot, icon_type: type });
	};

	const updateDotDescription = (description: Dot['description'] = '') => {
		onDotChange({ ...dot, description });
	};

	const toggleShowDescription = (showDescription: boolean) => {
		onDotChange({ ...dot, show_description: showDescription });
	};

	return (
		<>
			<Flex direction="row" style={{ gap: '16px' }}>
				<FlexItem style={{ flex: '1' }}>
					<Flex direction="column" style={{ gap: '16px' }}>
						<h2>{__('Dot Type', 'wpplugz-shoppable-image-pro')}</h2>
						<RadioControl
							selected={dot.dot_type || 'circle'}
							options={[
								{ label: 'Circle', value: 'circle' },
								{ label: 'Square', value: 'square' },
								{ label: 'Diamond', value: 'diamond' },
							]}
							onChange={updateDotType}
						/>
						<h2>{__('Dot Color', 'wpplugz-shoppable-image-pro')}</h2>
						<ColorPicker
							color={(dot.dot_color as string) || '#ffffff'}
							onChange={updateDotColor}
							enableAlpha
						/>
					</Flex>
				</FlexItem>
				<FlexItem style={{ flex: '1' }}>
					<Flex direction="column" style={{ gap: '16px' }}>
						<h2>{__('Icon Type', 'wpplugz-shoppable-image-pro')}</h2>
						<RadioControl
							selected={dot.icon_type || 'icon-plus'}
							options={[
								{ label: 'Plus', value: 'icon-plus' },
								{ label: 'Point', value: 'icon-point' },
								{ label: 'X', value: 'icon-x' },
								{ label: 'Star', value: 'icon-star' },
								{ label: 'Heart', value: 'icon-heart' },
							]}
							onChange={updateIconType}
						/>
						<h2>{__('Icon Color', 'wpplugz-shoppable-image-pro')}</h2>
						<ColorPicker
							color={(dot.icon_color as string) || '#000000'}
							onChange={updateIconColor}
							enableAlpha
						/>
					</Flex>
				</FlexItem>
			</Flex>
			<Flex>
				<FlexItem style={{ flex: '1' }}>
					<Flex direction="column" style={{ gap: '16px' }}>
						<h2>{__('Custom Description', 'wpplugz-shoppable-image-pro')}</h2>
						<CheckboxControl
							label={__('Show Description', 'wpplugz-shoppable-image-pro')}
							checked={dot.show_description || false}
							onChange={toggleShowDescription}
						/>
						<h2>{__('Customize Product Short Description', 'wpplugz-shoppable-image-pro')}</h2>
						<TextControl
							value={dot.description || ''}
							onChange={updateDotDescription}
						/>
					</Flex>
				</FlexItem>
			</Flex>
		</>
	);
};
