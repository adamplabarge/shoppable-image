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

const SelectorModal = React.memo(function SelectorModal({ isOpen, onSelect, onClose, postType, title }) {

  const per_page = 10

  const persist = useRef({ page: 1, value: '' })
  const observerTarget = useRef(null)

  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [searchValue, setSearchValue] = useState('')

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

  const search = async (where) => {
    setIsLoadingSearch(true)

    const requestArguments = {
      per_page,
      type: postType,
      search: persist.current.value,
      page: persist.current.page,
      restBase: postType,
      order: "asc",
      order_by: "menu_order",
    }

    const res = await getPosts(requestArguments)

    if (res instanceof Error) {
      persist.current.page = false
    } else {
      const { headers, data } = res

      setSearchResults((results) => [...results, ...data])
      persist.current.page += 1

    }

    setIsLoadingSearch(false)
  }

  const handleOnSearch = async (value = '') => {
    const trimmed = value.trim()

    if (searchValue !== trimmed) {
      setSearchResults([])
      setSearchValue(trimmed)
      persist.current.page = 1
      persist.current.value = trimmed
    }
  }

  const observerTargetCurrent = observerTarget?.current
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setTimeout(async () => {
            if (persist.current.page !== false && !isLoadingSearch)
              search('IntersectionObserver')
          }, 1000)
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
            <Flex style={{ flexDirection: 'column' }}>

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

              <FlexItem style={{ paddingBottom: 100 }}>
                <Flex justify="flex-start" style={{ flexWrap: 'wrap', justifyContent: 'center', marginBottom: 200 }}>
                  {
                    postsToShow.map(post => {
                      return (
                        <FlexItem key={post?.id}>
                          <Card
                            title={post?.title?.rendered}
                            mediaId={post?._embedded['wp:featuredmedia'][0].id}
                            postId={post?.id}
                            onSelect={() => handleOnSelect(post)}
                          />
                        </FlexItem>
                      )
                    })
                  }
                </Flex>
                {searchValue && <Flex style={{ justifyContent: 'center' }}><div ref={observerTarget}></div></Flex>}
                {showLoading && <Flex style={{ justifyContent: 'center' }}><Spinner /></Flex>}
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