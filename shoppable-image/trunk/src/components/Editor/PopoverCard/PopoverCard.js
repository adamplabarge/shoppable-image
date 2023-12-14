import { getWpJson } from '../../../hooks/useFetch'
import Card from '../../Card'
import { getPostMediaId, getPostRenderedTitle } from '../../../utils'

const PopoverCard = ({
	id,
	onRemove
}) => {

	const requestArguments = {
		include: [id],
		restBase: 'product',
	}
	// ToDo: Handle error path with non 200 status codes
	const [results = []] = getWpJson({ start: true, ...requestArguments})

	// ToDo: Handle empty results array
	return <Card
		mediaId={getPostMediaId(results[0])}
		title={getPostRenderedTitle(results[0])}
		onClick={onRemove}
		onClickText="Remove"
	/> 

}

export default PopoverCard