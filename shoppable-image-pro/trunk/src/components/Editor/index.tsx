/**
 * The Editor component.
 * 
 * This is the main component for the editor-block. 
 * It is also where the user interacts with the block when editing a shoppable-image post.
 * Here the Editor component is wrapped in the EditorProvider component.
 * This is done to provide the editor context to the Editor component.
 */
import { default as EditorComponent } from './Editor';
import { EditorProvider } from './EditorProvider';

/**
 * The Editor component with the editor context provider.
 * The props are left as any to allow for any props from WordPress API.
 */
const Editor = ( props: any ) => {
	return (
		<EditorProvider>
			<EditorComponent { ...props } />
		</EditorProvider>
	);
};

export default Editor;
