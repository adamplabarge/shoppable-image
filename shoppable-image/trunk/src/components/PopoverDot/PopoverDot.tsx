import { useState } from '@wordpress/element';
import { Popover } from '@wordpress/components';
import PopoverCard from 'components/PopoverCard';
import { iDot, iDotStyle } from 'common/types';
import { useEntityProp } from '@wordpress/core-data';

interface iPopoverDot {
	id: iDot[ 'id' ];
	x: iDot[ 'x' ];
	y: iDot[ 'y' ];
	product_id: iDot[ 'product_id' ]; // eslint-disable-line camelcase
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
}

const PopoverDot = ( {
	id = 0,
	x = 0,
	y = 0,
	product_id = 0, // eslint-disable-line camelcase
	onRemove,
	onChange,
	editable = false,
}: iPopoverDot ) => {
	const [ dotType ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_global'
	);
	const [ dotIcon ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_global'
	);
	const [ dotColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_color_global'
	);
	const [ dotIconColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_color_global'
	);

	const dotStyle: iDotStyle = {
		type: dotType,
		icon: dotIcon,
		color: dotColor,
		iconColor: dotIconColor,
	};

	const [ isVisible, setIsVisible ] = useState( false );

	const toggleVisible = () => {
		setIsVisible( ( state ) => ! state );
	};

	const className = `shpimg__dot-wrap shpble-img__dot--${ id }`;

	return (
		<li
			onMouseEnter={ toggleVisible }
			onMouseLeave={ toggleVisible }
			className={ className }
			style={ {
				top: `calc(${ y * 100 }% - 1rem)`,
				left: `calc(${ x * 100 }% - 1rem)`,
			} }
		>
			{ isVisible && (
				<Popover placement="top">
					<PopoverCard
						id={ product_id } // eslint-disable-line camelcase
						onRemove={ onRemove }
						onChange={ onChange }
						editable={ editable }
					/>
				</Popover>
			) }
			<span
				style={ { backgroundColor: dotStyle.color } }
				className={ `shpimg__dot shpimg__editor-dot shpimg__dot--${ dotStyle.type }` }
			>
				<div
					style={ { backgroundColor: dotStyle.iconColor } }
					className={ `shpimg__dot--${ dotStyle.icon }` }
				/>
			</span>
		</li>
	);
};

export default PopoverDot;
