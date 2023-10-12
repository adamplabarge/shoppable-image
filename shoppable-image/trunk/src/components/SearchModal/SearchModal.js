import React, { useState, useCallback, useEffect } from 'react'
import { TEXT_DOMAIN } from "../../constants"
import { useSelect } from '@wordpress/data'
import { store as coreDataStore } from '@wordpress/core-data'
import { parse } from "@wordpress/block-serialization-default-parser"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem, SearchControl } from '@wordpress/components'
import Card from '../Card'
import { getPosts } from '../../utils'
import { useDebounce } from '../../hooks'

const SelectorModal = React.memo( function SelectorModal ({ isOpen, onSelect, onClose, postType, title}) {

  const [searchValue, setSearchValue] = useState()
  const debouncedSearchValue = useDebounce(searchValue, 500)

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

  const handleOnSearch = (value) => {
    setSearchValue(value)
  }
  
  const search = useCallback(async () => {
    if (debouncedSearchValue) {
      const res = await handleRequest()
  
      console.log(res)
    }
  }, [debouncedSearchValue])

  useEffect(() => {
    search()
  }, [debouncedSearchValue, search])
  
  const handleRequest = async () => {
    const requestArguments = {
      per_page: 10,
			type: 'product',
			search: searchValue,
			page: 1,
      restBase: 'product'
    }
    
    return getPosts(requestArguments)
  }
  
  return (
      <>
      {
        isOpen && (
          <Modal 
            title={title} 
            onRequestClose={handleCloseModal}
            isFullScreen
          >
            <Flex style={{flexDirection: 'column'}}>

              <FlexItem style={{
                width: '100%',
                padding: '0 8px'
              }}>
                <SearchControl
                  onChange={handleOnSearch}
                  value={searchValue}
                  placeholder={'Search for WooCommerce Product'}
                />
              </FlexItem>

              <FlexItem>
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
              </FlexItem>
              
              <FlexItem style={{
                position: 'fixed',
                bottom: 0,
                right: 0,
                padding: '20px 40px',
                backgroundColor: '#FFF',
                borderTop: '1px solid #dddddd',
                width: '100%',
                textAlign: 'right'
              }}>
                <FlexItem>
                  <Button variant="secondary" onClick={handleCloseModal}>
                    {__("Close", TEXT_DOMAIN)}
                  </Button>
                </FlexItem>
              </FlexItem>

            </Flex>
          </Modal>
        )
      }
    </>
  )
})

export default SelectorModal