//import "./view.scss";
import "../../scss/styles.scss";

const View = React.forwardRef((props, ref) => {
	const { mediaUrl, onClick, mediaPaddingBottom, dots } = props;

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
						<Dot key={dot.id} {...dot} />
					))}
				</ul>
			</div>
		</div>
	);
});

export default View;

const Dot = ({ id, x, y }) => {
	const className = `shpimg__dot-wrap shpble-img__dot--${id}`;

	return (
		<>
			<li
				className={className}
				style={{
					top: `calc(${y * 100}% - 1rem)`,
					left: `calc(${x * 100}% - 1rem)`,
				}}
			>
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
		</>
	);
};
