import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import './index.scss';
import { ShoppableImage } from 'components/Icons';
import Editor from '../components/Editor';
import metadata from './block.json';

registerBlockType( metadata.name, {
	title: metadata.title,
	description: metadata.description,
	category: metadata.category,
	usesContext: [ 'postId' ],
	attributes: {
		dots: {
			type: 'array',
			default: [],
		},
		featured_media: {
			type: 'string', 
			default: ''
		},
	},
	icon: {
		src: <ShoppableImage />,
	},
	edit: Editor,
} );
