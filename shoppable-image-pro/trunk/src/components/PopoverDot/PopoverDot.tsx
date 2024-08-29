/**
 * The PopoverDot component.
 *
 *
 */
import { useState } from '@wordpress/element';
import { Popover } from '@wordpress/components';
import PopoverCard from 'components/PopoverCard';
import { Dot, DotStyle } from 'common/types';
import { useEntityProp } from '@wordpress/core-data';

type PopoverDotProps = {
	id: Dot[ 'id' ];
	x: Dot[ 'x' ];
	y: Dot[ 'y' ];
	product_id: Dot[ 'product_id' ]; // eslint-disable-line camelcase
	onRemove: () => void;
	onChange: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
	postType: string;
};

/**
 * The PopoverDot component.
 * @param root0
 * @param root0.id
 * @param root0.x
 * @param root0.y
 * @param root0.product_id
 * @param root0.onRemove
 * @param root0.onChange
 * @param root0.editable
 * @param root0.showNoProductDataMessage
 * @param root0.postType
 */
const PopoverDot = ( {
	id = 0,
	x = 0,
	y = 0,
	product_id = 0, // eslint-disable-line camelcase
	onRemove,
	onChange,
	editable = false,
	showNoProductDataMessage = false,
	postType,
}: PopoverDotProps ) => {
	// Get the global dot settings.
	const [ dotType ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_global'
	);

	// Get the global dot icon.
	const [ dotIcon ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_global'
	);

	// Get the global dot color.
	const [ dotColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_color_global'
	);

	// Get the global dot icon color.
	const [ dotIconColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_color_global'
	);

	// Set the dot style.
	const dotStyle: DotStyle = {
		type: dotType,
		icon: dotIcon,
		color: dotColor,
		iconColor: dotIconColor,
	};

	// Set the visibility state.
	const [ isVisible, setIsVisible ] = useState( false );

	// Toggle the visibility.
	const toggleVisible = () => {
		setIsVisible( ( state ) => ! state );
	};

	// Set the dot wrap class name with the id.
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
						showNoProductDataMessage={ showNoProductDataMessage }
						postType={ postType }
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
