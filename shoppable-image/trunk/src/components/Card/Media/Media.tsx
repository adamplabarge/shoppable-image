import { useState, useEffect } from '@wordpress/element'
import { useSelect } from '@wordpress/data'
import { store as coreDataStore } from '@wordpress/core-data'
import { Spinner } from '@wordpress/components'
import { iMedia } from 'common/types'
import { addProp } from 'common/typeUtils'

interface iMediaProps {
  id: iMedia['id']
}

const Media = ({ id } : iMediaProps) => {

  const [isLoading, setIsLoading] = useState(true)

  const { media } = useSelect(
    (select) => {
      const store = select(coreDataStore)
      addProp(store, 'getMedia', (id: number) => { return {} as iMedia})
      return {
        media: store.getMedia(id),
      }
    },
    [id]
  )

  useEffect(() => {
    if (Boolean(media))
      setIsLoading(false)
  }, [media])

  return (
    <div style={{width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {
        isLoading 
          ? <Spinner /> 
          : <img 
            style={{maxWidth: 150, height: 'auto', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 0px 0px 1px'}} 
            className={`wp-image-${id} thumbnail`} 
            src={media?.media_details?.sizes?.thumbnail?.source_url} 
          />
      }
    </div>
  )
}

export default Media