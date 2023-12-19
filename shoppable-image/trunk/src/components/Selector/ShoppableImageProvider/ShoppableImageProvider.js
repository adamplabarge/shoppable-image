import { createContext } from 'react'
import { useEntityRecords } from '@wordpress/core-data'
import { getPostMedia } from '../../../utils'
import { SHOPPABLE_IMAGE_POST_TYPE } from '../../../constants'
import { parse } from "@wordpress/block-serialization-default-parser"

const parseDots = (raw) => {
  const parsed = parse(raw)
  return parsed[0].attrs.dots || null
}

const ShoppableImageContext = createContext({ media: null }, () => ({ media: null }))

const ShoppableImageProvider = ({ shoppableImagePostId, children }) => {	
	const { hasResolved, records } = useEntityRecords( 'postType', SHOPPABLE_IMAGE_POST_TYPE, { 
		include: [ shoppableImagePostId ],
		_embed: true,
	});

	const post = Array.isArray(records) && records.length ? records[0] : null
	const media = post ? getPostMedia(post) : null

	const dots = post ? parseDots(post?.content?.raw) : []
	
  return (
    <ShoppableImageContext.Provider value={{ 
			hasResolved, 
			media,
			dots
		}}>
      {children}
    </ShoppableImageContext.Provider>
  )
}

export { ShoppableImageContext, ShoppableImageProvider }