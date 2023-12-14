import { default as EditorComponent } from './Editor'
import { MediaProvider } from './MediaProvider'

const Editor = (props) => {
  return (
    <MediaProvider>
      <EditorComponent {...props} />
    </MediaProvider>
  )
}

export default Editor