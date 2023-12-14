import PopoverDot from "../PopoverDot"

const View = React.forwardRef(({ 
	media, 
	onClick, 
	dots, 
	onRemove,
	showOverlay,
	overlayText
}, ref) => {

	const {
		media_details = {}
	} = media
	const { height = 1, width = 1 } = media_details
	const mediaPaddingBottom = ((height - width) / width + 1) * 100
	const url = media?.source_url || media?.url
	 
	return (
		<div className="shpimg shpimg-editor shpimg-editor-view">
			<span className="shpimg__image">
				<span
					className="shpimg__aspect"
					style={{ paddingBottom: `${mediaPaddingBottom}%`, overflow: 'hidden' }}
				>
					{
						showOverlay && (
							<span
								className="shpimg__aspect"
								style={{ 
									paddingBottom: `${mediaPaddingBottom}%`, 
									zIndex: 10, 
									backgroundColor: 'rgba(153, 153, 153, 0.4)',
									position: 'absolute',
									top: 0,
									display: 'flex',
									alignItems: 'center', 
									justifyContent: 'center',
									pointerEvents: 'none'
								}}
							>
								<h3 style={{color: '#eff', backgroundColor: 'rgba(153, 153, 153, 0.7)', borderRadius: '4px', padding: '0 16px'}}>{overlayText}</h3>
							</span>
						)
					}
					<img className={`wp-image`} ref={ref} onClick={onClick} src={url} width={width} height={height}/>
				</span>
			</span>
			<div
				className="shpimg__dots-list"
				style={{ paddingBottom: `${mediaPaddingBottom}%` }}
			>
				<ul>
					{dots.map((dot) => (
						<PopoverDot key={dot.id} {...dot} onRemove={onRemove} />
					))}
				</ul>
			</div>
		</div>
	)
})

export default View