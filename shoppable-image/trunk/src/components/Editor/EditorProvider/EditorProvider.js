import { useState, useEffect, createContext } from 'react'
import { useEntityRecords } from '@wordpress/core-data'
import { getPostMedia } from '../../../utils'

const EditorContext = createContext({ media: null }, () => ({ media: null }))

const EditorProvider = ({ children }) => {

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

	const contextValue = { 
		hasResolved, 
		currentMedia, 
		setCurrentMedia
	}

  return (
    <EditorContext.Provider value={contextValue}>
      {children}
    </EditorContext.Provider>
  )
}

export { EditorContext, EditorProvider }