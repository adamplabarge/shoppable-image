/**
 * The Editor component.
 *
 * This is the main component for the editor-block.
 * It is also where the user interacts with the block when editing a shoppable-image post.
 * Here the Editor component is wrapped in the EditorProvider component.
 * This is done to provide the editor context to the Editor component.
 */
import { Editor as EditorComponent, EditorProps } from './Editor';
import { EditorMediaProvider } from './EditorMediaProvider';
import { EditorProvider, EditorProviderProps } from './EditorContext';
import { CurrencyProvider } from 'components/CurrencyProvider/CurrencyProvider';

/**
 * The Editor component with the editor context provider.
 * The props are left as any to allow for any props from WordPress API.
 * @param props
 */

const Editor = ( props: EditorProps ) => {
	return (
		<EditorMediaProvider>
			<CurrencyProvider>
				<EditorProvider
					{ ...( props as unknown as EditorProviderProps ) }
				>
					<EditorComponent { ...props } />
				</EditorProvider>
			</CurrencyProvider>
		</EditorMediaProvider>
	);
};

export default Editor;
