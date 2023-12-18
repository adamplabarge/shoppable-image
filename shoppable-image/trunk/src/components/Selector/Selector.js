import { useState, useContext } from 'react'
import { TEXT_DOMAIN, SHOPPABLE_IMAGE_POST_TYPE } from "../../constants"
import { useBlockProps } from '@wordpress/block-editor'
import { __ } from '@wordpress/i18n'
import { Button, Placeholder } from '@wordpress/components'
import SearchModal from '../SearchModal'
import { MediaContext } from './MediaProvider'

const SelectorModal = (props) => {

  const { setAttributes } = props

  const { __, currentMedia } = useContext(MediaContext)

  const [showSearch, setShowSearch] = useState(false)

  const handleSelectShoppableImage = () => {
    setShowSearch(true)
  }

  const handleOnSearchSelect = (post) => {
    setAttributes({ shoppableImagePostId: post?.id})
  }

  const handleOnModelClose = () => {
    setShowSearch(false)
  }

  return (
    <Placeholder
      {...useBlockProps()}
      label={__("Shoppable Image", TEXT_DOMAIN)}
      instructions={__("Instructions in case this isn't obvious what to do.", TEXT_DOMAIN)}
    >
      {
        currentMedia?.source_url && <div style={{paddingBottom: 10}}>
          <img src={currentMedia?.source_url} alt="" />
        </div>
      }

      <Button
				variant="primary"
				className=""
				onClick={handleSelectShoppableImage}
			>
				{__("Choose a Shoppable Image", TEXT_DOMAIN)}
			</Button>

      <SearchModal
				isOpen={showSearch}
				onSelect={handleOnSearchSelect}
				onClose={handleOnModelClose}
				postType={SHOPPABLE_IMAGE_POST_TYPE}
				title={__("Select Shoppable Image", TEXT_DOMAIN)}
        placeholder={__("Search for Shoppable Image", TEXT_DOMAIN)}
			/>
    </Placeholder>
  )
}

export default SelectorModal