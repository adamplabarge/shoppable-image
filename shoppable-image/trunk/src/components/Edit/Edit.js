import { useSelect } from "@wordpress/data";
import { SHOPPABLE_IMAGE_POST_TYPE } from '../../constants'
import Editor from '../Editor'
import Selector from '../Selector'

const Edit = (props) => {
  const { isShoppableImage } = useSelect((select) => {
    const { getCurrentPostType } = select("core/editor");
    return {
        isShoppableImage: getCurrentPostType() === SHOPPABLE_IMAGE_POST_TYPE,
      };
  });
  return isShoppableImage ? <Editor {...props} /> : <Selector {...props} />
}

export default Edit