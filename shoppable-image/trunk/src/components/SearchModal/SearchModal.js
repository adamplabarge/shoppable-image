import React, { useState, useCallback, useEffect, useRef } from 'react'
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

  const per_page = 10
  const observerTarget = useRef(null)
  const presistent = useRef({ page: 1, totalPages: 1, totalPosts: 0 })

  const [totalPages, setTotalPages] = useState(1)
  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [searchValue, setSearchValue] = useState()
  const debouncedSearchValue = useDebounce(searchValue, 500)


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

  const handleCloseModal = () => {
    onClose(false)
  }

  const handleOnSelect = (post) => {
    handleCloseModal()
    onSelect(post)
  }

  const handleOnSearch = (value) => {
    setSearchValue(value)
  }
  
  const search = useCallback(async () => {
    if (debouncedSearchValue) {
      setIsLoadingSearch(true)

      
      const res = await handleRequest()
      
      if (res instanceof Error)
        presistent.current.page = false

      const { headers, data } = res
      presistent.current.totalPages = headers['x-wp-totalpages']
      presistent.current.totalPosts = headers['x-wp-total']

      setSearchResults((results) => [...results, ...data])
      setIsLoadingSearch(false)
    }
  }, [debouncedSearchValue])
  
  const handleRequest = async () => {
    const { page = 1 } = presistent?.current

    const requestArguments = {
      per_page,
			type: 'product',
			search: searchValue,
			page,
      restBase: 'product'
    }

    return getPosts(requestArguments)
  }

  useEffect(() => {
    search()
  }, [debouncedSearchValue, search])

  const observerTargetCurrent = observerTarget?.current
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (presistent.current.page !== false) {
              presistent.current.page += 1
              search()
            }
          }, 500)
        }
      },
      { threshold: 1 }
    );
  
    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }
  
    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current)
      }
    };
  }, [observerTargetCurrent])

  const showLoading = searchValue ? isLoadingSearch : !hasResolved
  const postsToShow = searchValue ? searchResults : posts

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
                <Flex justify="flex-start" style={{flexWrap: 'wrap', justifyContent: 'center', marginBottom: 200}}>
                  {
                    postsToShow?.map(post => {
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
                {  showLoading && <Spinner /> }
                { searchValue && <div ref={observerTarget}></div> }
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