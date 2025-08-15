import { forwardRef, ReactNode } from '@wordpress/element';

type PlaceholderProps = {
	children: ReactNode;
	label?: string;
	icon?: ReactNode;
	instructions?: ReactNode;
};

/**
 * Placeholder component.
 * A custom placeholder component that doesn't complain if a ref is used in the children.
 *
 * @since 1.0.4
 */
export const Placeholder = forwardRef< HTMLDivElement, PlaceholderProps >(
	( { children, label, icon, instructions, ...rest }, ref ) => {
		return (
			<div ref={ ref } { ...rest }>
				<div className="components-placeholder__label">
					{ icon && icon }
					{ label && label }
				</div>
				{ instructions && (
					<div className="components-placeholder__instructions">
						{ instructions }
					</div>
				) }

				<div className="components-placeholder__fieldset">
					{ children }
				</div>
			</div>
		);
	}
);

export default Placeholder;
