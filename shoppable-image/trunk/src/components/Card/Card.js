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
  onSelect
}) => {

  const { media } = useSelect(
    (select) => {
      return {
        media: select(coreDataStore).getMedia(mediaId),
      }
    },
    [mediaId]
  )

  const handleSelect = () => {
    onSelect(postId, mediaId)
  }

  return (
    <CardBase style={{width: 250}}>
      <CardMedia>
        {
          !Boolean(media) ? <Spinner /> : (
            <img style={{maxWidth: 250, height: 'auto'}} className={`wp-image-${mediaId} thumbnail`} src={media?.media_details?.sizes?.thumbnail?.source_url} />
          )
        }
      </CardMedia>
      <CardBody style={{marginBottom: 16}}>
        <Flex>
          <FlexItem>
            <p>{title}</p>
          </FlexItem>
        </Flex>
        <Flex justify="center">
          <FlexItem>
            <Button
              variant="secondary"
              onClick={handleSelect}
            >
              {__("Select", TEXT_DOMAIN)}
            </Button>
          </FlexItem>
        </Flex>
      </CardBody>
    </CardBase>
  )
}

export default Card