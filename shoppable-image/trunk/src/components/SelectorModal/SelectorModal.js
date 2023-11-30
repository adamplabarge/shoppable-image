import { useState } from 'react'
import { TEXT_DOMAIN, SHOPPABLE_IMAGE_POST_TYPE } from "../../constants"
import { useSelect } from '@wordpress/data'
import { useBlockProps } from '@wordpress/block-editor'
import { store as coreDataStore } from '@wordpress/core-data'
import { parse } from "@wordpress/block-serialization-default-parser"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem, Placeholder } from '@wordpress/components'
import Card from '../Card'
import SearchModal from '../SearchModal'

const SelectorModal = (props) => {

  const { attributes, setAttributes } = props
  const {
    shoppableImagePostId = 0,
  } = attributes

  const [showSearch, setShowSearch] = useState(false)

  const handleSelectShoppableImage = () => {
    setShowSearch(true)
  }

  const handleOnSearchSelect = () => {

  }

  const handleOnModelClose = () => {
    setShowSearch(false)
  }

  return (
    <Placeholder
      {...useBlockProps()}
      label={__("Select Shoppable Image", TEXT_DOMAIN)}
      instructions={__("Instructions in case this isn't obvious what to do.", TEXT_DOMAIN)}
    >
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
			/>
    </Placeholder>
  )
}

export default SelectorModal