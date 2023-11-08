import { useState } from '@wordpress/element'
import { Popover } from '@wordpress/components'
import Card from '../../Card'

const PopoverDot = ({ id, x, y, onRemove, productId }) => {

	const [isVisible, setIsVisible] = useState(false)
	const toggleVisible = () => {
		setIsVisible((state) => !state)
	}

	const className = `shpimg__dot-wrap shpble-img__dot--${id}`

	return (
		<li
			onClick={() => toggleVisible(v => !v)}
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
					<Card
						postId={productId}
						action={() => onRemove(id)}
						actionText="Remove"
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