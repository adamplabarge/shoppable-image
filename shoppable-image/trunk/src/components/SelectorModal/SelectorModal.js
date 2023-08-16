import { useState } from 'react'
import { TEXT_DOMAIN, SHOPPABLE_IMAGE_POST_TYPE } from "../../constants"
import { useSelect } from '@wordpress/data'
import { useBlockProps } from '@wordpress/block-editor'
import { store as coreDataStore } from '@wordpress/core-data'
import { parse } from "@wordpress/block-serialization-default-parser"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem, Placeholder } from '@wordpress/components'
import Card from '../Card'

const SelectorModal = () => {

  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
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

  return (
    <Placeholder
      {...useBlockProps()}
      label={__("Select Shoppable Image", TEXT_DOMAIN)}
      instructions={__("Instructions in case this isn't obvious what to do.", TEXT_DOMAIN)}
    >
      <Flex justify="flex-start">
        <FlexItem>
          <br />
          <Button
            variant="primary"
            onClick={handleOpenModal}
          >
            {__("Select Shoppable Image", TEXT_DOMAIN)}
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