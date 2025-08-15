import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { ALLOWED_MEDIA_TYPES } from 'common/constants';
import { useContext } from '@wordpress/element';
import { EditorContext, EditorContextProps } from '../EditorContext';

export const EditorMediaUploader = () => {
	const { onSelectMedia } = useContext(
		EditorContext as React.Context< EditorContextProps >
	);

	return (
		<Flex>
			<FlexItem>
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ onSelectMedia }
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
