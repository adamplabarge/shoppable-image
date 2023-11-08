import { Card as CardBase, CardBody, CardMedia } from '@wordpress/components'
import { TEXT_DOMAIN } from "../../constants"
import { useSelect } from '@wordpress/data'
import { store as coreDataStore } from '@wordpress/core-data'
import { Button, Spinner, Flex, FlexItem } from '@wordpress/components'
import { __ } from '@wordpress/i18n'

const Card = ({
  title,
  mediaId,
  postId,
  onClick,
  text = 'Select'
}) => {

  const { media } = useSelect(
    (select) => {
      return {
        media: select(coreDataStore).getMedia(mediaId),
      }
    },
    [mediaId]
  )

  const handleOnClick = () => {
    onClick(postId, mediaId)
  }

  return (
    <CardBase style={{width: 150, height: 300}}>
      <CardMedia style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {
          !Boolean(media) ? <div style={{width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Spinner /></div> : (
            <img style={{maxWidth: 150, height: 'auto'}} className={`wp-image-${mediaId} thumbnail`} src={media?.media_details?.sizes?.thumbnail?.source_url} />
          )
        }
      </CardMedia>
      <CardBody style={{marginBottom: 16, display: 'flex', flexDirection: 'column', height: 150, justifyContent: 'space-between'}}>
        <Flex>
          <FlexItem>
            <p>{title}</p>
          </FlexItem>
        </Flex>
        <Flex justify="center">
          <FlexItem>
            <Button
              variant="secondary"
              onClick={handleOnClick}
            >
              {__(text, TEXT_DOMAIN)}
            </Button>
          </FlexItem>
        </Flex>
      </CardBody>
    </CardBase>
  )
}

export default Card