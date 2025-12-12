import { useContext } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { BlockEditProps } from '@wordpress/blocks';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import { EditorMediaUploader } from './EditorMediaUploader';
import { EditorContext, EditorContextProps } from './EditorContext';
import { Spinner, Modal } from '@wordpress/components';
import { EditorCore } from './EditorCore';
import { EditDot } from './EditDot';
import { EditorSearch } from './EditorSearch';
import { InspectorControlsSettings } from './InspectorControlsSettings/InspectorControlsSettings';
import { EditorBlockControls } from 'components/BlockControls/EditorBlockControls';

export type EditorProps = BlockEditProps< object >;

export const Editor = ( { attributes, setAttributes, context } ) => {

	const { postId } = context;
	const {
		hasResolved,
		currentMedia,
		showSearchModal,
		showEditModal,
		showModal,
		closeModal,
		onSelectMedia
	} = useContext( EditorContext as React.Context< EditorContextProps > );

	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	return (
		<Placeholder
			{ ...blockProps }
			label={ __(
				'Shoppable Image Pro - Editor',
				'wpplugz-shoppable-image-pro'
			) }
			icon={ <ShoppableImage style={ { width: 20, height: 20 } } /> }
		>
			<EditorBlockControls
				postId={ postId }
				currentMedia={ currentMedia }
				handleOnSelectMedia={ (args) => {
										console.log('args', args)

					onSelectMedia(args)
				} }
			/>

			{ ! hasResolved && <Spinner /> }

			{ hasResolved && ! Boolean( currentMedia ) && (
				<EditorMediaUploader />
			) }

			{ Boolean( currentMedia ) && <EditorCore /> }

			{ showModal && (
				<Modal
					isFullScreen
					title={
						showSearchModal
							? __(
									'Search for Product',
									'wpplugz-shoppable-image-pro'
							  )
							: __(
									'Customize Dot',
									'wpplugz-shoppable-image-pro'
							  )
					}
					onRequestClose={ closeModal! }
					className={
						showSearchModal
							? 'shpimg-search-modal'
							: 'shpimg-edit-modal'
					}
				>
					{ showSearchModal && <EditorSearch /> }

					{ showEditModal && <EditDot /> }
				</Modal>
			) }

			<InspectorControlsSettings
				attributes={ attributes }
				setAttributes={ setAttributes }
			/>
		</Placeholder>
	);
};
