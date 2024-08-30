import { useContext, useRef } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';
import {
	EditorContext,
	EditorContentProviderProps,
} from './EditorProvider/EditorProvider';
import {
	useEditorActions,
	useMediaDisplay,
	useMedia
} from './hooks';
import { Dot, Block } from 'common/types';
import SearchModal from '../SearchModal';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import { EditDotModal } from './EditDotModal/EditDotModal';
import { MediaUploader } from './MediaUploader/MediaUploader';
import { ShowSelectedMedia } from './ShowSelectedMedia/ShowSelectedMedia';

export type EditorProps = Block & {
	attributes: {
		dots: Dot[];
	};
	setAttributes: ( arg0: { dots: Dot[] } ) => void;
	context: {
		postId: number;
	};
};

export const Editor = ( {
	attributes: { dots },
	setAttributes,
	context: { postId },
}: EditorProps ) => {
	const imgRef = useRef< HTMLImageElement >( null );
	
	const { hasResolved, currentMedia, setCurrentMedia } =
		useContext< EditorContentProviderProps >( EditorContext );

	const {
		toggleSearch,
		toggleEditingDot,
		handleAddDot,
		handleAddNewDot,
		handleCancelAddDot,
		handleEditingDot,
		handleOnSearchSelect,
		handleOnSearchClose,
		handleOnRemove,
		handleOnEdit,
		getEditingDot,
		isAddingDot, isEditingDot, editingDotId, isShowSearch
	} = useEditorActions( dots, setAttributes, imgRef, setCurrentMedia );

	const { handleOnSelectMedia } = useMedia( setCurrentMedia );

	const { showLoader, showMediaUpload, showCurrentMedia } = useMediaDisplay(
		hasResolved,
		currentMedia
	);

	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	const selectedDot = getEditingDot(editingDotId);

	return (
		<Placeholder
			{ ...blockProps }
			label={ __(
				'Shoppable Image Pro - Editor',
				'wpplugz-shoppable-image-pro'
			) }
			icon={ <ShoppableImage style={ { width: 20, height: 20 } } /> }
		>
			{ showLoader && <Spinner /> }

			{ showMediaUpload && (
				<MediaUploader onSelect={ handleOnSelectMedia } />
			) }

			{ showCurrentMedia && (
				<ShowSelectedMedia
					isAddingDot={ isAddingDot }
					handleCancelAddDot={ handleCancelAddDot }
					handleAddDot={ handleAddDot }
					imgRef={ imgRef }
					currentMedia={ currentMedia }
					dots={ dots }
					hidePopovers={ isAddingDot || isEditingDot }
					handleAddNewDot={ handleAddNewDot }
					handleOnRemove={ handleOnRemove }
					handleOnEdit={ handleOnEdit }
					handleOnSelectMedia={ handleOnSelectMedia }
					postId={ postId }
				/>
			) }

			{ isShowSearch && (
				<SearchModal
					onSelect={ handleOnSearchSelect }
					onClose={ handleOnSearchClose }
					onCancel={ toggleSearch }
					postType="product"
					title={ __(
						'Select Product',
						'wpplugz-shoppable-image-pro'
					) }
					placeholder={ __(
						'Start typing to search for WooCommerce Product',
						'wpplugz-shoppable-image-pro'
					) }
				/>
			) }

			{ isEditingDot && selectedDot && (
				<EditDotModal
					onClose={ toggleEditingDot }
					onSave={ handleEditingDot }
					dot={ selectedDot }
				/>
			) }
		</Placeholder>
	);
};
