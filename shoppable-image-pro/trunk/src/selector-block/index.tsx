// BlockEditProps is exported from @wordpress/blocks but lint doesn't think so.
// eslint-disable-next-line import/named
import {
	registerBlockType,
	BlockEditProps,
	BlockConfiguration,
} from '@wordpress/blocks';
import {
	useBlockProps,
	AlignmentToolbar,
	BlockControls,
} from '@wordpress/block-editor';
import './style.scss';
import './index.scss';
import { Selector } from '../components/Selector';
import metadata from './block.json';
import { ShoppableImage } from 'components/Icons';

export type SelectorBlockProps = {
	shoppable_image_post_id: number;
	alignment: string;
};

const Edit = ( props: BlockEditProps< SelectorBlockProps > ) => {
	const { attributes, setAttributes } = props;

	const onChangeAlignment = ( newAlignment: string ) => {
		setAttributes( {
			alignment: newAlignment === undefined ? 'none' : newAlignment,
		} );
	};

	const blockProps = useBlockProps();

	return (
		<div { ...blockProps }>
			<BlockControls>
				<AlignmentToolbar
					value={ attributes.alignment }
					onChange={ onChangeAlignment }
				/>
			</BlockControls>
			<Selector { ...props } />
		</div>
	);
};

const selectorBlockConfig: BlockConfiguration< SelectorBlockProps > = {
	attributes: {
		shoppable_image_post_id: {
			type: 'number',
			default: 0,
		},
		alignment: {
			type: 'string',
			default: 'none',
		},
	},
	title: metadata.title,
	description: metadata.description,
	category: metadata.category,
	icon: {
		src: <ShoppableImage />,
	},
	edit: Edit,
};

registerBlockType< SelectorBlockProps >( metadata.name, selectorBlockConfig );
