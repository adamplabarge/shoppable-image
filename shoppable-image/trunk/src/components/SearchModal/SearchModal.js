import React from 'react'
import { useState, useEffect, useRef } from '@wordpress/element'
import { TEXT_DOMAIN } from "common/constants"
import { __ } from '@wordpress/i18n'
import { Button, Modal, Spinner, Flex, FlexItem, SearchControl } from '@wordpress/components'
import Card from 'components/Card'
import { getPosts, getPostMediaId, getPostRenderedTitle } from 'common/utils'

const SelectorModal = React.memo(function SelectorModal({ isOpen, onSelect, onClose, postType, title, placeholder }) {

  const per_page = 50

  const persist = useRef({ page: 1, searchValue: '' })
  const observerTarget = useRef(null)

  const [isLoading, setIsLoadingSearch] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [searchValue, setSearchValue] = useState('')

  const handleCloseModal = () => {
    onClose(false)
  }

  const handleOnSelect = (post) => {
    handleCloseModal()
    onSelect(post)
  }

  const incrementPersistPage = () => persist.current.page += 1
  const resetPersistPage = () => persist.current.page = 1
  const setPersistSearchValue = (value) => persist.current.searchValue = value

  const search = async () => {
    setIsLoadingSearch(true)

    const res = await handleRequest()

    if (res instanceof Error) {
      persist.current.page = false
      // handle error
    } else if (res.data.length) {
      setSearchResults((results) => [...results, ...res.data])
      incrementPersistPage()
    } else {
      // handle no results
    }

    setIsLoadingSearch(false)
  }

  const handleRequest = async () => {
    const requestArguments = {
      per_page,
      type: postType,
      search: persist.current.searchValue,
      page: persist.current.page,
      restBase: postType,
      order: "asc",
      order_by: "menu_order",
    }

    return getPosts(requestArguments)
  }

  const handleOnSearch = (value = '') => {
    const trimmed = value.trim()

    if (searchValue !== trimmed) {
      setSearchResults([])
      resetPersistPage()
      setSearchValue(trimmed)
      setPersistSearchValue(trimmed)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (persist.current.page !== false && !isLoading)
              search()
          }, 10)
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
  }, [observerTarget?.current])

  useEffect(() => {
    if (!Boolean(searchValue) && searchResults.length === 0)
      search()
  }, [searchValue, searchResults])

  const showNoResults = Boolean(searchValue) && searchResults.length === 0 && !isLoading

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
                  placeholder={placeholder}
                />
              </FlexItem>

              <FlexItem style={{ paddingBottom: 100 }}>
                <Flex justify="flex-start" style={{ flexWrap: 'wrap', justifyContent: 'center', marginBottom: 200 }}>
                  {
                    searchResults.map(post => {
                      return (
                        <FlexItem key={post?.id}>
                          <Card
                            mediaId={getPostMediaId(post)}
                            title={getPostRenderedTitle(post)}
                            onSelect={() => handleOnSelect(post)}
                            editable
                          />
                        </FlexItem>
                      )
                    })
                  }
                </Flex>

                {showNoResults && <Flex style={{ justifyContent: 'center' }}><div>No Results Found</div></Flex>}

                <Flex style={{ justifyContent: 'center' }}><div ref={observerTarget}></div></Flex>

                {isLoading && <Flex style={{ justifyContent: 'center' }}><Spinner /></Flex>}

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