import { default as SelectorComponent } from './Selector';
import { ShoppableImageProvider } from './ShoppableImageProvider';
import { iBlock } from 'common/types';
interface iSelector extends iBlock {
	attributes: {
		shoppable_image_post_id: number;
	};
}

const Selector = ( props: iSelector ) => {
	const { attributes } = props;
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
