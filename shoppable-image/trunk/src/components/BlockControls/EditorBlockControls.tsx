import { BlockControls } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton } from '@wordpress/components';
import { image } from '@wordpress/icons';
import { CopyShortcodeToolbarButton } from 'components/BlockControls/CopyToClipboard/CopyShortcodeToolbarOption';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import type { PostTypeMedia } from 'common/types';

export type EditorBlockControlsProps = {
	postId: number;
	currentMedia: PostTypeMedia  | null;
	handleOnSelectMedia: ( media: { id: number; url: string } ) => void;
}

export const EditorBlockControls = ( {
	postId,
	currentMedia,
	handleOnSelectMedia,
}: EditorBlockControlsProps ) => (
	<BlockControls>
		<ToolbarGroup>
			{ currentMedia && (
				<MediaUploadCheck>
					<MediaUpload
						title={ __(
							'Replace image',
							'wpplugz-shoppable-image'
						) }
						value={ currentMedia?.id }
						onSelect={ handleOnSelectMedia }
						allowedTypes={ [ 'image' ] }
						render={ ( { open } ) => (
							<ToolbarButton
								icon={ image }
								label={ __(
									'Replace image',
									'wpplugz-shoppable-image'
								) }
								onClick={ open }
							/>
						) }
					/>
				</MediaUploadCheck>
			) }

			<CopyShortcodeToolbarButton postId={ postId } />
		</ToolbarGroup>
	</BlockControls>
);
