import { useState } from 'react'
import { TEXT_DOMAIN, SHOPPABLE_IMAGE_POST_TYPE } from "../../constants"
import { useSelect } from '@wordpress/data'
import { useBlockProps } from '@wordpress/block-editor'
import { store as coreDataStore } from '@wordpress/core-data'
import { parse } from "@wordpress/block-serialization-default-parser"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem, Placeholder } from '@wordpress/components'
import Card from '../Card'

const SelectorModal = (props) => {

  const { attributes, setAttributes } = props
  const {
    shoppableImagePostId = 0,
    shoppableImageMediaId = 0
  } = attributes

  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleOnSelect = (postId, mediaId) => {
    handleCloseModal()
    setAttributes({
      shoppableImagePostId: parseInt(postId),
      shoppableImageMediaId: parseInt(mediaId)
    })
  }

  const { posts, hasResolved } = useSelect(select => {
    const selectorArgs = ['postType', SHOPPABLE_IMAGE_POST_TYPE, {
      per_page: 100,
      order: "asc",
      order_by: "menu_order",
    }]

    return {
      posts: select(coreDataStore).getEntityRecords(...selectorArgs),
      hasResolved: select(coreDataStore).hasFinishedResolution(
        'getEntityRecords',
        selectorArgs
      ),
    }
  })

  const { shoppableImagePost, hasResolved: shoppableImageHasResolved, shoppableImageMedia } = useSelect(
    (select) => {

      const selectorArgs = ['postType', SHOPPABLE_IMAGE_POST_TYPE, shoppableImagePostId]
      
      return {
        shoppableImagePost: select(coreDataStore).getEntityRecord(
          ...selectorArgs
        ),
        hasResolved: select(coreDataStore).hasFinishedResolution(
          'getMedia',
          [shoppableImageMediaId]
        ),
        shoppableImageMedia: select(coreDataStore).getMedia(shoppableImageMediaId)
      }
    },
    [shoppableImagePostId, shoppableImageMediaId]
  )

  return (
    <Placeholder
      {...useBlockProps()}
      label={__("Select Shoppable Image", TEXT_DOMAIN)}
      instructions={__("Instructions in case this isn't obvious what to do.", TEXT_DOMAIN)}
    >
      <Flex justify="flex-start">
        <FlexItem>
          {
            Boolean(shoppableImageMediaId) && !shoppableImageHasResolved && <Spinner />
          }
          {
            Boolean(shoppableImageMedia) && <img className={`wp-image-${shoppableImageMediaId}`} src={shoppableImageMedia?.source_url} alt={`${shoppableImagePost?.title?.raw} selected Shoppable Image`} />
          }
        </FlexItem>
      </Flex>
      <Flex justify="flex-start">
        <FlexItem>
          <br />
          <Button
            variant="primary"
            onClick={handleOpenModal}
          >
            {Boolean(shoppableImageMedia) ? __("Change Shoppable Image", TEXT_DOMAIN) : __("Select Shoppable Image", TEXT_DOMAIN)}
          </Button>
        </FlexItem>
      </Flex>
      {
        isModalOpen && (
          <Modal title={__("Select Shoppable Image", TEXT_DOMAIN)} onRequestClose={handleCloseModal}>
            <div style={{ width: `calc(100vw - 100px)` }}>
              {!hasResolved ? <Spinner /> :
                (
                  <Flex justify="flex-start">
                    {
                      posts?.map(post => {
                        const [parsed] = parse(post?.content?.raw)
                        const { attrs } = parsed

                        return (
                          <FlexItem key={post?.id}>
                            <Card
                              title={post?.title?.rendered}
                              mediaId={attrs?.mediaId}
                              postId={post?.id}
                              onSelect={handleOnSelect}
                            />
                          </FlexItem>
                        )
                      })
                    }
                  </Flex>
                )}

            </div>
            <hr />
            <Flex justify="flex-end">
              <FlexItem>
                <Button variant="secondary" onClick={handleCloseModal}>
                  {__("Close", TEXT_DOMAIN)}
                </Button>
              </FlexItem>
            </Flex>
          </Modal>
        )
      }
    </Placeholder>
  )
}

export default SelectorModal