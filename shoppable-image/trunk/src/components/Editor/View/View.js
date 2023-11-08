import PopoverDot from "../PopoverDot"

const View = React.forwardRef(({ mediaUrl, onClick, mediaPaddingBottom, dots, onRemove }, ref) => {

	return (
		<div className="shpimg shpimg-editor shpimg-editor-view">
			<span className="shpimg__image">
				<span
					className="shpimg__aspect"
					style={{ paddingBottom: `${mediaPaddingBottom}%` }}
				>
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