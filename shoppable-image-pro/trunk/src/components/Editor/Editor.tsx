import { useContext } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { BlockEditProps } from '@wordpress/blocks';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import { EditorMediaUploader } from './EditorMediaUploader';
import { EditorContext, EditorContextProps } from './EditorContext';
import { Spinner } from '@wordpress/components';
import { EditorCore } from './EditorCore';
import { SearchModal } from 'components/SearchModal';

export type EditorProps = BlockEditProps< {} >;

export const Editor = ( {}: EditorProps ) => {

	const { 
    showMediaUpload,
    isLoading,
    hasCurrentMedia,
		showSearchModal,
		setShowSearchModal,
		onSearchSelect,
  } =
		useContext< EditorContextProps >( EditorContext );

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

			{ showSearchModal && <SearchModal
					onSelect={ onSearchSelect }
					onClose={ () => setShowSearchModal( false ) }
					onCancel={ () => setShowSearchModal( false ) }
					postType="product"
					title={ __(
						'Select Product',
						'wpplugz-shoppable-image-pro'
					) }
					placeholder={ __(
						'Start typing to search for WooCommerce Product',
						'wpplugz-shoppable-image-pro'
					) }
				/> }
		</Placeholder>
	);
};
