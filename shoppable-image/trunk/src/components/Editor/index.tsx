import { default as EditorComponent } from './Editor';
import { EditorProvider } from './EditorProvider';

const Editor = ( props ) => {
	return (
		<EditorProvider>
			<EditorComponent { ...props } />
		</EditorProvider>
	);
};

export default Editor;
