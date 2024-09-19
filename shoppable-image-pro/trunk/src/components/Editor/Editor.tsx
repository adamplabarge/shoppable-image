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
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { SearchWithControls } from 'components/SearchModal/SearchWithControls';

export type EditorProps = BlockEditProps< object >;

export const Editor = () => {
	const {
		currentMedia,
		showMediaUpload,
		isLoading,
		hasCurrentMedia,
		showSearchModal,
		showEditModal,
		editingDot,
		showModal,
		handleCloseSearchModal,
		handleOnSearchSelect,
		handleCloseEditModal,
		handleSaveEditModal,
		handleCloseModal
	} = useContext< EditorContextProps >( EditorContext );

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
			{ isLoading && <Spinner /> }

			{ showMediaUpload && <EditorMediaUploader /> }

			{ hasCurrentMedia && <EditorCore /> }

			{ showModal && (
				<Modal
					title={ __( 'Add Dot', 'wpplugz-shoppable-image-pro' ) }
					onRequestClose={ handleCloseModal }
				>
					{ showSearchModal && (
						<SearchWithControls
							onSelect={ handleOnSearchSelect }
							onClose={ handleCloseSearchModal }
							onCancel={ handleCloseSearchModal }
							postType="product"
							placeholder={ __(
								'Start typing to search for WooCommerce Product',
								'wpplugz-shoppable-image-pro'
							) }
						/>
					) }

					{ showEditModal && editingDot && (
						<EditDot
							dot={ editingDot }
							onClose={ handleCloseEditModal }
							onSave={ handleSaveEditModal }
							media={ currentMedia }
							postType={ WOO_COMMERCE_POST_TYPE }
						/>
					) }
				</Modal>
			) }
		</Placeholder>
	);
};
