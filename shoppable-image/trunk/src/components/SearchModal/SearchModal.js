import React from 'react'
import { TEXT_DOMAIN } from "../../constants"
import { useSelect } from '@wordpress/data'
import { store as coreDataStore } from '@wordpress/core-data'
import { parse } from "@wordpress/block-serialization-default-parser"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem } from '@wordpress/components'
import Card from '../Card'

const SelectorModal = React.memo( function SelectorModal ({ isOpen, onSelect, onClose, postType, title}) {

  const handleCloseModal = () => {
    onClose(false)
  }

  const handleOnSelect = (post) => {
    handleCloseModal()
    onSelect(post)
  }

  const { posts, hasResolved } = useSelect(select => {
    const selectorArgs = ['postType', postType, {
      per_page: 100,
      order: "asc",
      order_by: "menu_order",
      _embed: true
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
      <>
      {
        isOpen && (
          <Modal 
            title={title} 
            onRequestClose={handleCloseModal}
            isFullScreen
          >
            <div>
              {!hasResolved ? <Spinner /> :
                (
                  <Flex justify="flex-start" style={{flexWrap: 'wrap', justifyContent: 'center'}}>
                    {
                      posts?.map(post => {

                        const [parsed] = parse(post?.content?.raw)
                        const { attrs } = parsed

                        return (
                          <FlexItem key={post?.id}>
                            <Card
                              title={post?.title?.rendered}
                              mediaId={post?._embedded['wp:featuredmedia'][0].id}
                              postId={post?.id}
                              onSelect={() =>handleOnSelect(post)}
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
    </>
  )
})

export default SelectorModal