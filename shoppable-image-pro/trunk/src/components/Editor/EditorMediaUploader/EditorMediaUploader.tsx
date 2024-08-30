import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { ALLOWED_MEDIA_TYPES } from 'common/constants';
import { PostTypeMedia } from 'common/types';

export type EditorMediaUploaderProps = {
	onSelect: ( arg0: PostTypeMedia ) => void;
};

export const EditorMediaUploader = ( { onSelect }: EditorMediaUploaderProps ) => {
	return (
		<Flex>
			<FlexItem>
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ onSelect }
						allowedTypes={ ALLOWED_MEDIA_TYPES }
						render={ ( { open } ) => (
							<Button variant="primary" onClick={ open }>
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
	);
};
