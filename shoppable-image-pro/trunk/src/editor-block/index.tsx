import { registerBlockType, BlockConfiguration } from '@wordpress/blocks';
import './style.scss';
import './index.scss';
import { ShoppableImage } from 'components/Icons';
import Editor from '../components/Editor';
import metadata from './block.json';
import { Dots } from '../common/types';

export type EditorBlockAttributes = {
	showProductsInModal: boolean;
	dots: Dots;
};

const editorBlockConfigs: BlockConfiguration< EditorBlockAttributes > =
	( metadata.name,
	{
		title: metadata.title,
		description: metadata.description,
		category: metadata.category,
		usesContext: [ 'postId' ],
		attributes: {
			showProductsInModal: {
				type: 'boolean',
				default: false,
			},
			dots: {
				type: 'array',
				default: [],
			},
		},
		icon: {
			src: <ShoppableImage />,
		},
		edit: Editor,
	} );

registerBlockType< EditorBlockAttributes >( metadata.name, editorBlockConfigs );
