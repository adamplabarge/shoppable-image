import PopoverDot from "../PopoverDot"

const View = React.forwardRef(({ 
	mediaUrl, 
	onClick, 
	mediaPaddingBottom, 
	dots, 
	onRemove,
	showOverlay,
	overlayText
}, ref) => {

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
								}}
							>
								<h3 style={{color: '#eff', backgroundColor: 'rgba(153, 153, 153, 0.7)', borderRadius: '4px', padding: '0 16px'}}>{overlayText}</h3>
							</span>
						)
					}
					<img className={`wp-image`} ref={ref} onClick={onClick} src={mediaUrl} />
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