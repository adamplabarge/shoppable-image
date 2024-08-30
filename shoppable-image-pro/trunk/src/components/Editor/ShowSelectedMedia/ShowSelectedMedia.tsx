import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem, Notice } from '@wordpress/components';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { Dot, FeaturedMedia } from 'common/types';
import View from '../../View';
import CopyToClipboard from 'components/CopyToClipboard';

export type ShowSelectedMediaProps = {
	isAddingDot: boolean;
	imgRef: React.RefObject< HTMLImageElement >;
	currentMedia: FeaturedMedia | null;
	dots: Dot[];
	isHidePopovers: boolean;
	postId: number;
	handleCancelAddDot: () => void;
	handleAddDot: () => void;
	handleAddNewDot: ( e: React.MouseEvent< HTMLImageElement > ) => void;
	handleOnRemove: ( id: Dot[ 'id' ] ) => void;
	handleOnEdit: ( id: Dot[ 'id' ] ) => void;
	handleOnSelectMedia: ( media: FeaturedMedia ) => void;
};

export const ShowSelectedMedia = ( {
	isAddingDot,
	handleCancelAddDot,
	handleAddDot,
	imgRef,
	currentMedia,
	dots,
	isHidePopovers,
	handleAddNewDot,
	handleOnRemove,
	handleOnEdit,
	handleOnSelectMedia,
	postId,
}: ShowSelectedMediaProps ) => {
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
								isAddingDot ? handleCancelAddDot : handleAddDot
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
						onRemove={ handleOnRemove }
						onEdit={ handleOnEdit }
						isHidePopovers={ isHidePopovers }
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
