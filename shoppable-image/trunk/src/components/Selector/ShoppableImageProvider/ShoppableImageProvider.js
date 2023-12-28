import { createContext } from 'react'
import { useEntityRecords } from '@wordpress/core-data'
import { getPostMedia, parseFor } from '../../../utils'
import { SHOPPABLE_IMAGE_POST_TYPE } from '../../../constants'

const ShoppableImageContext = createContext({ media: null }, () => ({ media: null }))

const ShoppableImageProvider = ({ shoppable_image_post_id, children }) => {	
	
	const { hasResolved, records } = useEntityRecords( 'postType', SHOPPABLE_IMAGE_POST_TYPE, { 
		include: [ shoppable_image_post_id ],
		_embed: true,
	});

	const post = Array.isArray(records) && records.length ? records[0] : null
	const media = post ? getPostMedia(post) : null
	const dots = post ? parseFor(post?.content?.raw, 'dots') : []
	const postNotFound = Array.isArray(records) && records.length === 0
	
  return (
    <ShoppableImageContext.Provider value={{ 
			hasResolved, 
			media,
			dots,
			postNotFound
		}}>
      {children}
    </ShoppableImageContext.Provider>
  )
}

export { ShoppableImageContext, ShoppableImageProvider }