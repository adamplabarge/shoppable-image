// BlockEditProps is exported from @wordpress/blocks but lint doesn't think so.
// eslint-disable-next-line import/named
import { registerBlockType, BlockEditProps } from '@wordpress/blocks';
import {
	useBlockProps,
	AlignmentToolbar,
	BlockControls,
} from '@wordpress/block-editor';
import './style.scss';
import './index.scss';
import Selector from '../components/Selector';
import metadata from './block.json';
import { ShoppableImage } from 'components/Icons';

interface CustomBlockAttributes {
	shoppable_image_post_id: number;
	alignment: string;
}

registerBlockType< CustomBlockAttributes >( metadata.name, {
	title: metadata.title,
	description: metadata.description,
	category: metadata.category,
	attributes: {
		// the post id of the selected Shoppable-Image
		shoppable_image_post_id: {
			type: 'number',
			default: 0,
		},
		alignment: {
			type: 'string',
			default: 'none',
		},
	},
	icon: {
		src: <ShoppableImage />,
	},
	edit: ( props: BlockEditProps< CustomBlockAttributes > ) => {
		const { attributes, setAttributes } = props;

		const onChangeAlignment = ( newAlignment: string ) => {
			setAttributes( {
				alignment: newAlignment === undefined ? 'none' : newAlignment,
			} );
		};

		return (
			// eslint-disable-next-line react-hooks/rules-of-hooks
			<div { ...useBlockProps() }>
				<BlockControls>
					<AlignmentToolbar
						value={ attributes.alignment }
						onChange={ onChangeAlignment }
					/>
				</BlockControls>
				<Selector { ...props } />
			</div>
		);
	},
} );
