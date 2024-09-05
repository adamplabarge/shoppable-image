import { useContext } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Dot, Block } from 'common/types';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import { EditorMediaUploader } from './EditorMediaUploader';
import { EditorContext, EditorContextProps } from './EditorContext';
import { Spinner } from '@wordpress/components';
import { EditorCore } from './EditorCore';

export type EditorProps = Block & {
	
};

export const Editor = ( {}: EditorProps ) => {

	const { 
    showMediaUpload,
    isLoading,
    hasCurrentMedia,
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
		</Placeholder>
	);
};
