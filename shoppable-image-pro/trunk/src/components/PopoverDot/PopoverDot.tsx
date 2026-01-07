/**
 * The PopoverDot component.
 *
 *
 */
/**
 * The PopoverDot component.
 */
import { useState } from 'react';
import { Popover } from '@wordpress/components';
import PopoverCard from 'components/PopoverCard';
import type { Dot as DotType, DotStyle } from 'common/types';
import { useEntityProp } from '@wordpress/core-data';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Dot } from './Dot';

type PopoverDotProps = {
	onRemove?: () => void;
	onEdit?: () => void;
	editable: boolean;
	postType: string;
	draggable?: boolean;
	isOverlay?: boolean;
} & DotType;

const PopoverDot = ( {
	id = 0,
	x = 0,
	y = 0,
	product_id = 0, // eslint-disable-line camelcase
	onRemove,
	onEdit,
	editable = false,
	postType,
	dot_color,
	icon_color,
	dot_type,
	icon_type,
	draggable = false,
	isOverlay = false,
}: PopoverDotProps ) => {
	/**
	 * Global dot settings
	 */
	const [ globalDotType ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_global'
	);

	const [ globalDotIcon ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_global'
	);

	const [ globalDotColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_color_global'
	);

	const [ globalDotIconColor ] = useEntityProp(
		'root',
		'site',
		'wpplugz_shoppable_image_dot_icon_color_global'
	);

	const dotStyle: DotStyle = {
		type: dot_type || globalDotType,
		icon: icon_type || globalDotIcon,
		color: dot_color || globalDotColor,
		iconColor: icon_color || globalDotIconColor,
	};

	/**
	 * Popover visibility
	 */
	const [ isPopupVisible, setIsPopupVisible ] = useState( false );

	const toggleVisible = () => {
		if ( isDragging || isOverlay ) {
			return;
		}
		setIsPopupVisible( ( state ) => ! state );
	};

	/**
	 * dnd-kit draggable
	 */
	const { attributes, listeners, setNodeRef, transform, isDragging } =
		useDraggable( {
			id: `draggable-${ id }`,
			disabled: ! draggable || isOverlay,
		} );

const containerStyle: React.CSSProperties = isOverlay
  ? {
      position: 'relative',
      top: 0,
      left: 0,
    }
  : {
      position: 'absolute',
      top: `calc(${y * 100}% - 1rem)`,
      left: `calc(${x * 100}% - 1rem)`,
    };


	const className = [
		'shpimg__dot-wrap',
		`shpimg-img__dot--${ id }`,
		isOverlay ? 'shpimg__dot--overlay' : '',
	]
		.filter( Boolean )
		.join( ' ' );

	return (
		<li
			onMouseEnter={ toggleVisible }
			onMouseLeave={ toggleVisible }
			className={ className }
			style={containerStyle}
		>
			{ ! isDragging && ! isOverlay && isPopupVisible && (
				<Popover placement="top">
					<PopoverCard
						id={ product_id } // eslint-disable-line camelcase
						{ ...( onRemove && { onRemove } ) }
						{ ...( onEdit && { onEdit } ) }
						editable={ editable }
						postType={ postType }
					/>
				</Popover>
			) }

			<span
				ref={ setNodeRef }
				style={ {
					cursor: draggable ? 'grab' : 'default',
					opacity: isDragging ? 0.4 : 1,
				} }
				{ ...listeners }
				{ ...attributes }
			>
				<Dot dotStyle={ dotStyle } />
			</span>
		</li>
	);
};

export default PopoverDot;
