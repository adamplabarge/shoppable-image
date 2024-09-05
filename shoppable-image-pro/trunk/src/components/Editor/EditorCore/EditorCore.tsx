import { useRef, useContext } from 'react';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem, Notice } from '@wordpress/components';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { Dot, FeaturedMedia, PostTypeMedia } from 'common/types';
import View from '../../View';
import CopyToClipboard from 'components/CopyToClipboard';
import { EditorContext, EditorContextProps } from '../EditorContext';

export type EditorCoreProps = {};

export const EditorCore = ( {}: EditorCoreProps ) => {

	const { 
		imgRef,
		isAddingDot,
		currentMedia,
		dots,
		postId,
		setIsAddingDot,
		handleAddNewDot,
		handleOnRemoveDot,
		handleOnEditDot,
	 } =
		useContext< EditorContextProps >( EditorContext );

	const handleAddDot = () => {
		setIsAddingDot( true );
	}

	const handleCancelAddDot = () => {
		setIsAddingDot( false );
	}

	return (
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
								isAddingDot ? (handleCancelAddDot) : handleAddDot
							}
							variant={ isAddingDot ? 'secondary' : 'primary' }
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
								<Notice status="info" isDismissible={ false }>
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
						onRemove={ handleOnRemoveDot }
						onEdit={ handleOnEditDot }
						isHidePopovers={ true }
						postType={ WOO_COMMERCE_POST_TYPE }
						editable
					/>
				</FlexItem>
			</Flex>
			<Flex>
				<FlexItem>
					<div style={ { paddingTop: 10 } }>
						{/* <MediaUploadCheck>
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
						</MediaUploadCheck> */}
					</div>
				</FlexItem>
				<FlexItem>
					<span>
						{ __( 'Shortcode: ', 'wpplugz-shoppable-image-pro' ) }
					</span>
					<CopyToClipboard
						text={ `[wpplugz-shoppable-image-pro id="${ postId }"]` }
					/>
				</FlexItem>
			</Flex>
		</>
	);
};
