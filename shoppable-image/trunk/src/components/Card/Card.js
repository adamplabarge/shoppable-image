import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants"
import { Card as CardBase, CardBody, CardMedia } from '@wordpress/components'
import { Button, Flex, FlexItem } from '@wordpress/components'
import Media from '../Media'

const Card = ({
  mediaId,
  title,
  onClick,
  onClickText = 'Select',
}) => {

  return (
    <CardBase style={{ width: 150, height: 300 }}>
      <CardMedia style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Media id={mediaId} />
      </CardMedia>
      <CardBody style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', height: 150, justifyContent: 'space-between' }}>
        <Flex>
          <FlexItem>
            <p>{title}</p>
          </FlexItem>
        </Flex>
        <Flex justify="center">
          <FlexItem>
            <Button
              variant="secondary"
              onClick={onClick}
            >
              {__(onClickText, TEXT_DOMAIN)}
            </Button>
          </FlexItem>
        </Flex>
      </CardBody>
    </CardBase>
  )
}

export default Card