import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { ALLOWED_MEDIA_TYPES } from 'common/constants';
import { useContext } from 'react';
import { EditorContext, EditorContextProps } from '../EditorContext';

export type EditorMediaUploaderProps = {};

type MediaUploadOnSelect = ( value: { id: number } & { [k: string]: any } ) => void;

export const EditorMediaUploader = ( { }: EditorMediaUploaderProps ) => {

	const { 
	handleOnSelectMedia
  } =
		useContext< EditorContextProps >( EditorContext );

	return (
		<Flex>
			<FlexItem>
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ handleOnSelectMedia as MediaUploadOnSelect }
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
