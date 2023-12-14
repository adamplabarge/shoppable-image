import { default as SelectorComponent } from './Selector'
import { MediaProvider } from './MediaProvider'

const Selector = (props) => {
  const { attributes } = props
  const {
    shoppableImagePostId = 0,
  } = attributes
  
  return (
    <MediaProvider shoppableImagePostId={shoppableImagePostId}>
      <SelectorComponent {...props} />
    </MediaProvider>
  )
}

export default Selector 