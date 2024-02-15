import { useState } from '@wordpress/element'
import { Popover } from '@wordpress/components'
import PopoverCard from 'components/PopoverCard'
import { iDot, iDotStyle } from 'common/types'
import api from '@wordpress/api';

interface iPopoverDot {
  id: iDot['id']
  x: iDot['x']
	y: iDot['y']
	productId: iDot['productId']
	onRemove: () => void
	onChange: () => void
	editable: boolean
	dotStyle: iDotStyle
}

const PopoverDot = ({ 
	id = 0, 
	x = 0, 
	y = 0, 
	productId = 0,
	onRemove,
	onChange,
	editable = false,
	dotStyle = {
		type: 'circle',
		icon: 'icon-point',
		color: '#fff',
		iconColor: '#000'
	}
} : iPopoverDot) => {

	const [isVisible, setIsVisible] = useState(false)

	const toggleVisible = () => {
		setIsVisible((state) => !state)
	}
	
	const className = `shpimg__dot-wrap shpble-img__dot--${id}`

	return (
		<li
			onMouseEnter={toggleVisible}
			onMouseLeave={toggleVisible}
			className={className}
			style={{
				top: `calc(${y * 100}% - 1rem)`,
				left: `calc(${x * 100}% - 1rem)`,
			}}
		>
			{isVisible && (
				<Popover
					placement="top"
				>
					<PopoverCard 
						id={productId} 
						onRemove={onRemove}
						onChange={onChange}
						editable={editable}
					/>
				</Popover>
			)
			}
			<span
				style={{backgroundColor: dotStyle.color}} 
				className={`shpimg__dot shpimg__editor-dot shpimg__dot--${dotStyle.type}`}
			>
				<div
					style={{backgroundColor: dotStyle.iconColor}}
					className={`shpimg__dot--${dotStyle.icon}`}
				/>
			</span>
		</li>
	)
}

export default PopoverDot