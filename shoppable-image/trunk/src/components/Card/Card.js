import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants"
import { Card as CardBase, CardBody, CardMedia } from '@wordpress/components'
import { Button, Flex, FlexItem } from '@wordpress/components'
import Media from './Media'

const Card = ({
  mediaId = 0,
  title = '',
  onRemove,
  onChange,
  onSelect,
  editable = false
}) => {

  const showEditControls = editable && typeof(onRemove) === 'function' && typeof(onChange) === 'function'
  const showSelectControls = editable && typeof(onSelect) === 'function'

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
              <span width={8} />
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