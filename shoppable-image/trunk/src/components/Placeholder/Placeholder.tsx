import { forwardRef, ReactNode } from 'react';

interface iPlaceholderProps {
	children: ReactNode;
	label?: string;
	icon?: ReactNode;
	instructions?: ReactNode;
}

export const Placeholder = forwardRef< HTMLDivElement, iPlaceholderProps >(
	( { children, label, icon, instructions, ...rest }, ref ) => {
		return (
			<div ref={ ref } { ...rest }>
				<div className="components-placeholder__label">
					{ icon && icon }
					{ label && label }
				</div>
				<div className="components-placeholder__instructions">
					{ instructions }
				</div>
				<div className="components-placeholder__fieldset">
					{ children }
				</div>
			</div>
		);
	}
);

export default Placeholder;
