import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "common/constants"
import { Card as CardBase, CardBody, CardMedia, Button, Flex, FlexItem } from '@wordpress/components'
import Media from 'components/Card/Media'
import { iPostTypeMedia } from 'common/types'

interface iCardProps {
  mediaId: iPostTypeMedia['id'] | null
  title: string | undefined
  onRemove?: () => void
  onChange?: () => VideoDecoder
  onSelect?: () => void
  editable: boolean
}

const Card = ({
  mediaId = 0,
  title = '',
  onRemove,
  onChange,
  onSelect,
  editable = false
} : iCardProps) => {

  const showEditControls = editable 
    && onRemove instanceof Function 
    && onChange instanceof Function

  const showSelectControls = editable 
    && onSelect instanceof Function

  return (
    <CardBase style={{ width: 180, height: 300 }}>
      <CardMedia style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 16 }}>
        <Media id={mediaId} />
      </CardMedia>
      <CardBody style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', height: 130, justifyContent: 'space-between', padding: 19 }}>
        <Flex>
          <FlexItem style={{width: '100%', textAlign: 'center'}}>
            <p style={{margin: 0}}>{title}</p>
          </FlexItem>
        </Flex>
        {
          showSelectControls && <>
            <Flex justify="center">
              <FlexItem>
                <Button
                  variant="secondary"
                  onClick={onSelect}
                >
                  {__("Select", TEXT_DOMAIN)}
                </Button>
              </FlexItem>
            </Flex>
          </>
        }
        {
          showEditControls && <>
            <Flex justify="center">
              <FlexItem>
                <Button
                  variant="secondary"
                  onClick={onRemove}
                >
                  {__("Remove", TEXT_DOMAIN)}
                </Button>
              </FlexItem>
              <span style={{width: 8}} />
              <FlexItem>
                <Button
                  variant="secondary"
                  onClick={onChange}
                >
                  {__("Change", TEXT_DOMAIN)}
                </Button>
              </FlexItem>
            </Flex>
          </>
        }
      </CardBody>
    </CardBase>
  )
}

export default Card