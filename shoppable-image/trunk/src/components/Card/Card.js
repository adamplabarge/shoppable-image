import { getWpJson } from '../../hooks/useFetch'
import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants"
import { Card as CardBase, CardBody, CardMedia, Spinner } from '@wordpress/components'
import { Button, Flex, FlexItem } from '@wordpress/components'
import Media from '../Media'
import { useCallback } from 'react'
import { getPostMediaId, getPostRenderedTitle } from '../../utils'

const Card = ({
  postId,
  action,
  actionText = 'Select'
}) => {

  const requestArguments = {
    include: [postId],
    restBase: 'product',
  }

  // ToDo: Handle error path with non 200 status codes
  const [results = [], isLoading = true, statusCode] = getWpJson({ start: true, ...requestArguments})

  const handleOnClick = useCallback(() => {
    action(postId, getPostMediaId(results[0]))
  }, [results, postId])

  return (
    <CardBase style={{ width: 150, height: 300 }}>
      {
        isLoading
          ? <Flex style={{ alignItems: 'center', justifyContent: 'center', height: 300 }}><Spinner /></Flex>
          : <>
            <CardMedia style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Media id={getPostMediaId(results[0])} />
            </CardMedia>
            <CardBody style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', height: 150, justifyContent: 'space-between' }}>
              <Flex>
                <FlexItem>
                  <p>{getPostRenderedTitle(results[0])}</p>
                </FlexItem>
              </Flex>
              <Flex justify="center">
                <FlexItem>
                  <Button
                    variant="secondary"
                    onClick={handleOnClick}
                  >
                    {__(actionText, TEXT_DOMAIN)}
                  </Button>
                </FlexItem>
              </Flex>
            </CardBody>
          </>
      }
    </CardBase>
  )
}

export default Card