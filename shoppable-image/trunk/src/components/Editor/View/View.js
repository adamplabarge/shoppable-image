import { useState, useEffect } from '@wordpress/element'
import { Popover, Spinner } from '@wordpress/components'
import { getPosts } from '../../../utils'
import Card from '../../Card'

const View = React.forwardRef(({ mediaUrl, onClick, mediaPaddingBottom, dots, onRemove }, ref) => {
	console.log(dots)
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
						<Dot key={dot.id} {...dot} onRemove={onRemove} />
					))}
				</ul>
			</div>
		</div>
	)
})

export default View

const Dot = ({ id, x, y, onRemove, productId }) => {

	const [ isVisible, setIsVisible ] = useState( false )
	const toggleVisible = () => {
			setIsVisible( ( state ) => ! state )
	}

	const className = `shpimg__dot-wrap shpble-img__dot--${id}`

	return (
		<>
			<li
				onClick={() => toggleVisible(v => !v) }
				className={className}
				style={{
					top: `calc(${y * 100}% - 1rem)`,
					left: `calc(${x * 100}% - 1rem)`,
				}}
				>
				{ isVisible && <DotPopover productId={productId} onRemove={() => onRemove(id)} />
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
		</>
	)
}

const DotPopover = ({
	onRemove,
	productId
}) => {

	const [post, setPost] = useState(null)
	const [isLoading, setIsLoading] = useState(true)

	const getPost = async () => {
    const requestArguments = {
      include: [productId],
      restBase: 'product',
    }

    const { data } = await getPosts(requestArguments)
		// need to handle not found and error paths
		setPost(data[0])
		setIsLoading(false)
  }

	useEffect(() => {
		if (!post)
			getPost()
	}, [])
	
	return (
		<Popover
			placement="top"
		>
			{
				isLoading ? <Spinner /> : <div>
					<div>
						<Card
							title={post.title.rendered}
							mediaId={post?._embedded['wp:featuredmedia'][0].id}
							postId={productId}
							onClick={onRemove}
							text="Remove"
						/>
					</div>
				</div>
			}
		</Popover>
	)
}