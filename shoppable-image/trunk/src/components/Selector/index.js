import { default as SelectorComponent } from './Selector'
import { ShoppableImageProvider } from './ShoppableImageProvider'

const Selector = (props) => {
  const { attributes } = props
  const {
    shoppableImagePostId = 0,
  } = attributes
  
  return (
    <ShoppableImageProvider shoppableImagePostId={shoppableImagePostId}>
      <SelectorComponent {...props} />
    </ShoppableImageProvider>
  )
}

export default Selector 