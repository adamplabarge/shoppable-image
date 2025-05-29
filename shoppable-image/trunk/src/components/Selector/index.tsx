/**
 * The Selector component.
 * 
 * This component is responsible for rendering the Selector component.
 * It is used to display a modal with a search input and a list of Shoppable Image cards.
 * This is the component that is used in a regular post, page or custom post type.
 */
import { default as SelectorComponent } from './Selector';
import { ShoppableImageProvider } from './ShoppableImageProvider';
import { Block } from 'common/types';
interface iSelector extends Block {
	attributes: {
		shoppable_image_post_id: number;
		alignment: string;
	};
}

/**
 * The Selector component.
 */
const Selector = ( props: iSelector ) => {

	// Get the attributes from the props.
	const { attributes } = props;

	// Get the shoppable_image_post_id attribute.
	const { shoppable_image_post_id = 0 } = attributes; // eslint-disable-line camelcase

	return (
		<ShoppableImageProvider
			shoppable_image_post_id={ shoppable_image_post_id } // eslint-disable-line camelcase
		>
			<SelectorComponent { ...props } />
		</ShoppableImageProvider>
	);
};

export default Selector;
