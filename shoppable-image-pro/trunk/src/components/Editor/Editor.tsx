import { useContext, useRef } from 'react';
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Spinner, Flex, FlexItem, Notice } from '@wordpress/components';
import { ALLOWED_MEDIA_TYPES, WOO_COMMERCE_POST_TYPE } from 'common/constants';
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
import View from '../View';
import CopyToClipboard from 'components/CopyToClipboard';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import DotInspectorControl from './DotInspectorControl/DotInspectorControl';

type EditorProps = Block & {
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

	const { 
		hasResolved,
		currentMedia,
		setCurrentMedia
	} = useContext< EditorContentProviderProps >( EditorContext );

	const { 
		createNewDot,
		setDotAttribute, 
		removeDot
	} = useDots(
		dots,
		setAttributes
	);

	const { 
		captureClickXY,
		resetClickXY,
		clickXY
	} = useImageCoordinates( imgRef );

	const { handleOnSelectMedia } = useMedia( setCurrentMedia );

	const { 
		isAddingDot,
		showSearch,
		isEditingDot,
		editingDotId,
		toggleAddDot,
		toggleSearch,
		toggleIsEditingDot,
		setEditingDotId
	} = useEditorState();

	const handleAddNewDot = ( e: React.MouseEvent< HTMLImageElement > ) => {
		e.preventDefault();
		captureClickXY( e );
		toggleSearch();
	};

	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	const showLoader = ! hasResolved && ! currentMedia;
	const showMediaUpload = ! currentMedia && hasResolved;
	const showCurrentMedia = currentMedia && hasResolved;

	const handleAddDot = () => {
		toggleAddDot();
	};

	const handleCancelAddDot = () => {
		toggleAddDot();
		resetClickXY();
	};

	const handleEditingDot = ( id: Dot['id'] ) => {
		const updatedDots = dots.map( ( dot: Dot ) =>
			dot.id === editingDotId ? { ...dot, product_id: id } : dot
		);
		setDotAttribute( updatedDots );
		toggleIsEditingDot();
		setEditingDotId( null );
	}

	const handleCreateNewDot = ( id: Dot['id'] ) => {
		const dot = createNewDot( clickXY, id );
		setDotAttribute( [ ...dots, dot ] );
		resetClickXY();
		toggleSearch();
		toggleAddDot();;
	}

	const handleOnSearchSelect = ( { id }: FeaturedMedia ) => {
		if (isEditingDot) {
			handleEditingDot( id );
		} else {
			handleCreateNewDot( id );
		}
	};

	const handleOnSearchClose = () => {
		resetClickXY();
		toggleSearch();
	};

	const handleOnRemove = ( id: Dot['id'] ) => {
		removeDot( id );
	};

	const handleOnChange = ( dot: Dot ) => {
		toggleIsEditingDot();
		setEditingDotId( dot.id );
		toggleSearch();
	};

	const selectedDot = {
		id: 1,
		product_id: 1,
		x: 1,
		y: 1,
		dotColor: 'red',
		iconColor: 'blue',
		dotShape: 'circle',
		iconShape: 'plus',
	};

	return (
		<Placeholder
			{ ...blockProps }
			label={ __(
				'Shoppable Image Pro - Editor',
				'wpplugz-shoppable-image-pro'
			) }
			icon={ <ShoppableImage style={ { width: 20, height: 20 } } /> }
		>
			<>{ showLoader && <Spinner /> }</>

			<>
				{ showMediaUpload && (
					<Flex>
						<FlexItem>
							<MediaUploadCheck>
								<MediaUpload
									onSelect={ handleOnSelectMedia }
									allowedTypes={ ALLOWED_MEDIA_TYPES }
									render={ ( { open } ) => (
										<Button
											variant="primary"
											onClick={ open }
										>
											{ __(
												'Choose an image',
												'wpplugz-shoppable-image-pro'
											) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
						</FlexItem>
					</Flex>
				) }
			</>
			<>
				{ showCurrentMedia && (
					<>
						<Flex
							justify="flex-start"
							align="center"
							style={ { height: 50, marginBottom: 10 } }
						>
							<FlexItem>
								<div style={ { paddingTop: 5 } }>
									<Button
										onClick={
											isAddingDot
												? handleCancelAddDot
												: handleAddDot
										}
										variant={
											isAddingDot
												? 'secondary'
												: 'primary'
										}
									>
										{ isAddingDot
											? __(
													'Cancel Adding Dot',
													'wpplugz-shoppable-image-pro'
											  )
											: __(
													'Add Dot',
													'wpplugz-shoppable-image-pro'
											  ) }
									</Button>
								</div>
							</FlexItem>
							<FlexItem style={ { width: '80%' } }>
								<div>
									{ isAddingDot && (
										<>
											<Notice
												status="info"
												isDismissible={ false }
											>
												{ __(
													'Click on the image where the dot should be located.',
													'wpplugz-shoppable-image-pro'
												) }
											</Notice>
										</>
									) }
								</div>
							</FlexItem>
						</Flex>
						<Flex>
							<FlexItem style={ { flex: 1 } }>
								<View
									ref={ imgRef }
									onClick={ handleAddNewDot }
									media={ currentMedia }
									dots={ dots }
									onRemove={ handleOnRemove }
									onChange={ handleOnChange }
									hidePopovers={ showSearch }
									postType={ WOO_COMMERCE_POST_TYPE }
									editable
								/>
							</FlexItem>
						</Flex>
						<Flex>
							<FlexItem>
								<div style={ { paddingTop: 10 } }>
									<MediaUploadCheck>
										<MediaUpload
											title={ __(
												'Replace image',
												'wpplugz-shoppable-image-pro'
											) }
											value={ currentMedia?.id }
											onSelect={ handleOnSelectMedia }
											allowedTypes={ [ 'image' ] }
											render={ ( { open } ) => (
												<Button
													onClick={ open }
													variant="secondary"
												>
													{ __(
														'Replace image',
														'wpplugz-shoppable-image-pro'
													) }
												</Button>
											) }
										/>
									</MediaUploadCheck>
								</div>
							</FlexItem>
							<FlexItem>
								<span>
									{ __(
										'Shortcode: ',
										'wpplugz-shoppable-image-pro'
									) }
								</span>
								<CopyToClipboard
									text={ `[wpplugz-shoppable-image-pro id="${ postId }"]` }
								/>
							</FlexItem>
						</Flex>
					</>
				) }
			</>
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
			{ selectedDot && (
				<DotInspectorControl
					dot={ selectedDot }
					onChangeDot={ ( updatedDot ) => {
						const updatedDots = dots.map( ( dot ) =>
							dot.id === selectedDot.id ? updatedDot : dot
						);
						setAttributes( { dots: updatedDots } );
					} }
				/>
			) }
		</Placeholder>
	);
};
