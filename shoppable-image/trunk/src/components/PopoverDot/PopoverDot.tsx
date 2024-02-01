import { useState } from '@wordpress/element'
import { Popover } from '@wordpress/components'
import PopoverCard from 'components/PopoverCard'
import { iDot, iDotStyle } from 'common/types'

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
			<span className="shpimg__dot shpimg__editor-dot">
				<span
					className="shpimg__dot-number"
					style={{
						fontSize: 10,
						zIndex: 10,
						position: "absolute",
						left: 15,
						color: "#000",
					}}
				>
					{id}
				</span>
			</span>
		</li>
	)
}

export default PopoverDot