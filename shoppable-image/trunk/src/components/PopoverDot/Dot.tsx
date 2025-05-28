import type { DotStyle } from 'common/types';

export  type DotProps = {
  dotStyle: DotStyle
}

export const Dot = ( {
  dotStyle = {
    type: 'circle',
    icon: 'circle',
    color: '#FF6B00',
    iconColor: '#fff',
  },
}: DotProps) => {
  return (
    <span
				style={ { backgroundColor: dotStyle.color } }
				className={ `shpimg__dot shpimg__editor-dot shpimg__dot--${ dotStyle.type }` }
			>
				<div
					style={ { backgroundColor: dotStyle.iconColor } }
					className={ `shpimg__dot--icon shpimg__dot--${ dotStyle.icon }` }
				/>
			</span>
  )
}