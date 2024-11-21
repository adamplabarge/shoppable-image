/**
 * The Selector component.
 *
 * This component is responsible for rendering the Selector component.
 * It is used to display a modal with a search input and a list of Shoppable Image cards.
 * This is the component that is used in a regular post, page or custom post type.
 */
import {
	Selector as SelectorComponent,
	SelectorProps as SelectorComponentProps,
} from './Selector';
import { ShoppableImageProvider } from './ShoppableImageProvider';
import { CurrencyProvider } from 'components/CurrencyProvider/CurrencyProvider';

export type SelectorProps = SelectorComponentProps;

/**
 * The Selector component.
 * @param props
 */
export const Selector = ( props: SelectorProps ) => {
	// Get the attributes from the props.
	const { attributes } = props;

	// Get the shoppable_image_post_id attribute.
	const { shoppable_image_post_id = 0 } = attributes; // eslint-disable-line camelcase

	return (
		<ShoppableImageProvider
			shoppable_image_post_id={ shoppable_image_post_id } // eslint-disable-line camelcase
		>
			<CurrencyProvider>
				<SelectorComponent { ...props } />
			</CurrencyProvider>
		</ShoppableImageProvider>
	);
};
