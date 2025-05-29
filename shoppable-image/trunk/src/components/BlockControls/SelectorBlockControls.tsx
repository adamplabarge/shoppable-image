import { AlignmentToolbar, BlockControls } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton } from '@wordpress/components';
import { image, external } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { PostTypeMedia } from 'common/types';

export type SelectorBlockControlsProps = {
	attributes: { alignment: string };
	onChangeAlignment: ( alignment: string ) => void;
	media: PostTypeMedia | null;
	onSelectShoppableImage: () => void;
	onGoToShoppableImage: () => void;
};

export const SelectorBlockControls = ( {
	attributes,
	onChangeAlignment,
	media,
	onSelectShoppableImage,
	onGoToShoppableImage,
}: SelectorBlockControlsProps ) => (
	<BlockControls>
		<AlignmentToolbar
			value={ attributes.alignment }
			onChange={ onChangeAlignment }
		/>
		<ToolbarGroup>
			{ Boolean( media ) && (
				<ToolbarButton
					icon={ image }
					label="Change Shoppable Image"
					onClick={ onSelectShoppableImage }
				/>
			) }

			<ToolbarButton
				icon={ external }
				label="Go to Shoppable Image"
				onClick={ onGoToShoppableImage }
			/>
		</ToolbarGroup>
	</BlockControls>
);
