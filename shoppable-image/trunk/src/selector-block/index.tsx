import { registerBlockType } from '@wordpress/blocks';
import {
	useBlockProps,
} from '@wordpress/block-editor';
import './style.scss';
import './index.scss';
import { SelectorProps } from 'components/Selector/Selector';
import Selector from '../components/Selector';
import metadata from './block.json';
import { ShoppableImage } from 'components/Icons';

// @ts-ignore disable-next-line
registerBlockType( metadata.name, {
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
	edit: ( props: SelectorProps ) => {
		return (
			<div { ...useBlockProps() }>
				<Selector { ...props } />
			</div>
		);
	},
} );
