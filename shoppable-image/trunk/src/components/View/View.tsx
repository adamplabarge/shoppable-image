import React from 'react'
import { useEntityProp } from '@wordpress/core-data'
import PopoverDot from "components/PopoverDot"

type Dot = {
	id: number,
	productId: number,
	x: number,
	y: number
}

type MediaDetails = {
	width: number,
	height: number
}

type Media = {
	source_url?: string,
	url?: string,
	media_details: MediaDetails
}

type Props = {
  media: Media;
  dots: Array<Dot>;
	onClick: React.MouseEventHandler<HTMLImageElement>,
	onRemove: (id: number) => number,
	onChange: (dot: Dot) => Dot,
	editable: boolean,
	hidePopovers: boolean
}

type Ref =  HTMLImageElement

const View = React.forwardRef<Ref, Props>(({ 
	media = {}, 
	dots = [], 
	onClick, 
	onRemove,
	onChange,
	editable = false,
	hidePopovers = false
}, ref) => {

	const [dotType] = useEntityProp('root', 'site', 'wpplugz_shoppable_image_dot_global')
	const [dotIcon] = useEntityProp('root', 'site', 'wpplugz_shoppable_image_dot_icon_global')
	const [dotColor] = useEntityProp('root', 'site', 'wpplugz_shoppable_image_dot_color_global')
	const [dotIconColor] = useEntityProp('root', 'site', 'wpplugz_shoppable_image_dot_icon_color_global')

	const dotStyle = {
		type: dotType,
		icon: dotIcon,
		color: dotColor,
		iconColor: dotIconColor
	}

	if (!media) return <></>
	
	const {
		media_details = {
			height: 1,
			width: 1
		}
	} = media

	const { height, width } = media_details

	const mediaPaddingBottom = ((height - width) / width + 1) * 100
	const url = media?.source_url || media?.url

	const editableProps = {
		ref,
		onClick
	}

	return (
		<div className="shpimg shpimg-editor shpimg-editor-view">
			<span className="shpimg__image">
				<span
					className="shpimg__aspect"
					style={{ paddingBottom: `${mediaPaddingBottom}%`, overflow: 'hidden' }}
				>
					<img 
						className={`wp-image`}  
						src={url} 
						width={width} 
						height={height}
						{...editable && editableProps }
					/>	
				</span>
			</span>
			<div
				className="shpimg__dots-list"
				style={{ paddingBottom: `${mediaPaddingBottom}%` }}
			>
				<ul>
					{!hidePopovers && dots.map((dot) => (
						<PopoverDot 
							key={dot.id} 
							{...dot} 
							onRemove={() => onRemove(dot.id)}
							onChange={() => onChange(dot)} 
							editable={editable}
							dotStyle={dotStyle}
						/>
					))}
				</ul>
			</div>
		</div>
	)
})

export default View