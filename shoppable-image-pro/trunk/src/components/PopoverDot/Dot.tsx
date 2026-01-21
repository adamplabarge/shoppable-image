import type { DotStyle } from 'common/types';

export type DotProps = {
	dotStyle: DotStyle;
	transform?: React.CSSProperties;
};

export const Dot = ( {
	dotStyle = {
		type: 'circle',
		icon: 'circle',
		color: '#FF6B00',
		iconColor: '#ffffff',
	},
}: DotProps ) => {
	// 1. Ensure we have an iconColor
	const iconColor = dotStyle.iconColor ?? '#ffffff';

	// 2. Remove alpha channel if present (take only first 6 hex chars)
	const iconColorNoAlpha = '#' + iconColor.replace(/^#/, '').substring(0, 6);

	// 3. Build styles
	const dotStyleCss: React.CSSProperties = {
		backgroundColor: dotStyle.color,
		border: `2px solid color-mix(in srgb, ${iconColorNoAlpha} 50%, transparent)`,
		// custom CSS variable if needed
		['--icon_color_no_alpha' as any]: iconColorNoAlpha,
	};

	const iconStyleCss: React.CSSProperties = {
		backgroundColor: iconColor,
	};

	return (
		<span
			style={ dotStyleCss }
			className={ `shpimg__dot shpimg__dot--${ dotStyle.type }` }
		>
			<div
				style={ iconStyleCss }
				className={ `shpimg__dot--icon shpimg__dot--${ dotStyle.icon }` }
			/>
		</span>
	);
};
