import { default as SelectorComponent } from './Selector'
import { ShoppableImageProvider } from './ShoppableImageProvider'
import { iBlock } from 'common/types'
interface iSelector extends iBlock {
  attributes: {
    shoppable_image_post_id: number
  }
}

const Selector = (props: iSelector) => {
  const { attributes } = props
  const {
    shoppable_image_post_id = 0,
  } = attributes
  
  return (
    <ShoppableImageProvider shoppable_image_post_id={shoppable_image_post_id}>
      <SelectorComponent {...props} />
    </ShoppableImageProvider>
  )
}

export default Selector