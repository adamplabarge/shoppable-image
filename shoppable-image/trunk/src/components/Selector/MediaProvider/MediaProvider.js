import { createContext } from 'react'
import { useEntityRecords } from '@wordpress/core-data'
import { getPostMedia } from '../../../utils'
import { SHOPPABLE_IMAGE_POST_TYPE } from '../../../constants'

const MediaContext = createContext({ media: null }, () => ({ media: null }))

const MediaProvider = ({ shoppableImagePostId, children }) => {	
	const { hasResolved, records } = useEntityRecords( 'postType', SHOPPABLE_IMAGE_POST_TYPE, { 
		include: [ shoppableImagePostId ],
		_embed: true,
	});

	const post = Array.isArray(records) && records.length ? records[0] : null
	const media = post ? getPostMedia(post) : null
	
  return (
    <MediaContext.Provider value={{ hasResolved, currentMedia: media }}>
      {children}
    </MediaContext.Provider>
  )
}

export { MediaContext, MediaProvider }