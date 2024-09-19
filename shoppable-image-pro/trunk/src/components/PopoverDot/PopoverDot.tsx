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
import { useDraggable } from '@dnd-kit/core';

type PopoverDotProps = {
	onRemove: () => void;
	onEdit: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
	postType: string;
	draggable?: boolean;
} & Dot;

const PopoverDot = ( {
	id = 0,
	x = 0,
	y = 0,
	product_id = 0, // eslint-disable-line camelcase
	onRemove,
	onEdit,
	editable = false,
	showNoProductDataMessage = false,
	postType,
	dot_color,
	icon_color,
	dot_type,
	icon_type,
	draggable = false,
}: PopoverDotProps ) => {
	// Get the global dot settings.
	const [ globalDotType ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_global'
	);

	// Get the global dot icon.
	const [ glabelDotIcon ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_global'
	);

	// Get the global dot color.
	const [ globalDotColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_color_global'
	);

	// Get the global dot icon color.
	const [ globalDotIconColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_color_global'
	);

	// Set the dot style.
	const dotStyle: DotStyle = {
		type: dot_type || globalDotType,
		icon: icon_type || glabelDotIcon,
		color: dot_color || globalDotColor,
		iconColor: icon_color || globalDotIconColor,
	};

	// Set the visibility state.
	const [ isPopupVisible, setIsPopupVisiable ] = useState( false );

	// Toggle the visibility.
	const toggleVisible = () => {
		setIsPopupVisiable( ( state ) => ! state );
	};

	// Set the dot wrap class name with the id.
	const className = `shpimg__dot-wrap shpble-img__dot--${ id }`;

	const { attributes, listeners, setNodeRef, transform, isDragging } =
		useDraggable( {
			disabled: ! draggable,
			id: `draggable-${ id }`,
		} );

	const style = transform
		? {
				transform: `translate3d(${ transform.x }px, ${ transform.y }px, 0)`,
		  }
		: undefined;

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
			{ ! isDragging && isPopupVisible && (
				<Popover placement="top">
					<PopoverCard
						id={ product_id } // eslint-disable-line camelcase
						onRemove={ onRemove }
						onEdit={ onEdit }
						editable={ editable }
						showNoProductDataMessage={ showNoProductDataMessage }
						postType={ postType }
					/>
				</Popover>
			) }
			<span
				ref={ setNodeRef }
				{ ...listeners }
				{ ...attributes }
				style={ {
					...style,
					backgroundColor: dotStyle.color,
				} }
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
