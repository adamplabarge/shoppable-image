import { useContext, useRef } from 'react';
import {
	useBlockProps,
} from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import {
	EditorContext,
	EditorContentProviderProps,
} from './EditorProvider/EditorProvider';
import { useDots } from './hooks/useDots';
import { useImageCoordinates } from './hooks/useImageCoordinates';
import { useMedia } from './hooks/useMedia';
import { useEditorState } from './hooks/useEditorState';
import { Dot, Block, FeaturedMedia } from 'common/types';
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
	setattributes: ( arg0: { dots: Dot[] } ) => void;
	context: {
		postId: number;
	};
};

export const Editor = ( props: EditorProps ) => {
	const {
		attributes: { dots },
		setAttributes,
		context: { postId },
	} = props;

	const imgRef = useRef< HTMLImageElement >( null );

	const { hasResolved, currentMedia, setCurrentMedia } =
		useContext< EditorContentProviderProps >( EditorContext );

	const { createNewDot, setDotAttribute, removeDot } = useDots(
		dots,
		setAttributes
	);

	const { captureClickXY, resetClickXY, clickXY } =
		useImageCoordinates( imgRef );

	const { handleOnSelectMedia } = useMedia( setCurrentMedia );

	const {
		isAddingDot,
		showSearch,
		isEditingDot,
		editingDotId,
		toggleAddDot,
		toggleSearch,
		toggleIsEditingDot,
	} = useEditorState();

	const handleAddNewDot = ( e: React.MouseEvent< HTMLImageElement > ) => {
		if ( isAddingDot ) {
			e.preventDefault();
			captureClickXY( e );
			toggleSearch();
		}
	};

	const handleAddDot = () => {
		toggleAddDot();
	};

	const handleCancelAddDot = () => {
		toggleAddDot();
		resetClickXY();
	};

	const handleEditingDot = ( editedDot: Dot ) => {
		const updatedDots = dots.map( ( dot: Dot ) =>
			editedDot.id === editingDotId ? editedDot : dot
		);
		setDotAttribute( updatedDots );
		toggleIsEditingDot();
	};

	const handleCreateNewDot = ( id: Dot[ 'id' ] ) => {
		const dot = createNewDot( clickXY, id );
		setDotAttribute( [ ...dots, dot ] );
		resetClickXY();
		toggleSearch();
		toggleAddDot();
	};

	const handleOnSearchSelect = ( { id }: FeaturedMedia ) => {
		handleCreateNewDot( id );
	};

	const handleOnSearchClose = () => {
		resetClickXY();
		toggleSearch();
	};

	const handleOnRemove = ( id: Dot[ 'id' ] ) => {
		removeDot( id );
	};

	const handleOnEdit = ( id: Dot[ 'id' ] ) => {
		toggleIsEditingDot( id );
	};

	const findDot = ( id: Dot[ 'id' ] ) => {
		return dots.find( ( dot: Dot ) => dot.id === id );
	};

	const getEditingDot = () => {
		if ( editingDotId ) {
			return findDot( editingDotId );
		}
		return null;
	};

	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	const showLoader = ! hasResolved && ! currentMedia;
	const showMediaUpload = ! currentMedia && hasResolved;
	const showCurrentMedia = currentMedia && hasResolved;
	const hidePopovers = isAddingDot || isEditingDot;

	const selectedDot = getEditingDot();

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
					hidePopovers={ hidePopovers }
					handleAddNewDot={ handleAddNewDot }
					handleOnRemove={ handleOnRemove }
					handleOnEdit={ handleOnEdit }
					handleOnSelectMedia={ handleOnSelectMedia }
					postId={ postId }
				/>
			) }

			{ showSearch && (
				<SearchModal
					isOpen={ showSearch }
					onSelect={ handleOnSearchSelect }
					onClose={ handleOnSearchClose }
					onCancel={ toggleSearch }
					postType={ WOO_COMMERCE_POST_TYPE }
					title={ __(
						'Select Product',
						'wpplugz-shoppable-image-pro'
					) }
					placeholder={ __(
						'Start typeing to search for WooCommerce Product',
						'wpplugz-shoppable-image-pro'
					) }
				/>
			) }

			{ isEditingDot && (
				<EditDotModal
					isOpen={ isEditingDot }
					onClose={ toggleIsEditingDot }
					onSave={ handleEditingDot }
					dot={ selectedDot }
				/>
			) }
		</Placeholder>
	);
};
