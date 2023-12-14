import { useState, useEffect, createContext } from 'react'
import { useEntityRecords } from '@wordpress/core-data'
import { getPostMedia } from '../../../utils'

const MediaContext = createContext({ media: null }, () => ({ media: null }))

const MediaProvider = ({ children }) => {
  const { id, status, type } = wp.data.select('core/editor').getCurrentPost()
	
	const { hasResolved, records } = useEntityRecords( 'postType', type, { 
		include: [ id ],
		_embed: true,
		status,
	});

	const post = Array.isArray(records) && records.length ? records[0] : null
	const media = post ? getPostMedia(post) : null
	
	const [currentMedia, setCurrentMedia] = useState(media)

  useEffect(() => {
		if (media)
			setCurrentMedia(media)
	}, [media])

  return (
    <MediaContext.Provider value={{ hasResolved, currentMedia, setCurrentMedia }}>
      {children}
    </MediaContext.Provider>
  )
}

export { MediaContext, MediaProvider }