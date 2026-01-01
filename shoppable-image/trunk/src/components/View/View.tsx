/**
 * The View component.
 *
 * This component shows the selected Media and shoppale image dots.
 */
import React from 'react';
import PopoverDot from 'components/PopoverDot';
import { Dot, PostTypeMedia } from 'common/types';
import { getMediaDimensions } from './utils';

interface ViewProps {
	media: PostTypeMedia | null;
	dots: Dot[];
	onClick?: React.MouseEventHandler< HTMLImageElement >;
	onRemove?: ( id: number ) => void;
	onChange?: ( dot: Dot ) => void;
	editable?: boolean;
	hidePopovers?: boolean;
	postType: string;
}

/**
 * The View component.
 */
const View = React.forwardRef< HTMLImageElement, ViewProps >(
	(
		{
			media = {
				source_url: '',
				url: '',
			},
			dots = [],
			onClick,
			onRemove,
			onChange,
			editable = false,
			hidePopovers = false,
			postType,
		},
		ref
	) => {
		// If there is no media, return an empty fragment.
		if ( ! media ) return null;

		// Get the media details and alt text.
		const { width, height } = getMediaDimensions(media);
		const {
			alt_text = '', // eslint-disable-line camelcase
		} = media as PostTypeMedia;

		// Calculate the media padding bottom.
		const mediaPaddingBottom = ( ( height - width ) / width + 1 ) * 100;

		// Get the media URL.
		const url = media?.source_url || media?.url; // eslint-disable-line camelcase

		// Get the editable props.
		const editableProps = {
			ref,
			onClick,
		};

		/**
		 * Handle the on remove event.
		 */
		const handleOnRemove = ( id: number ) => {
			if ( onRemove instanceof Function ) onRemove( id );
		};

		/**
		 * Handle the on change event.
		 */
		const handleOnChange = ( dot: Dot ) => {
			if ( onChange instanceof Function ) onChange( dot );
		};

		return (
			<div className="shpimg shpimg-editor shpimg-editor-view">
				<div className="shpimg__wrapper">
					<div
						className="shpimg__aspect shpimg__image"
						style={ {
							paddingBottom: `${ mediaPaddingBottom }%`,
							overflow: 'hidden',
						} }
						// { ...( editable && editableProps ) }
					>
						<img
							className={ `wp-image` }
							src={ url }
							width={ width }
							height={ height }
							{ ...( editable && editableProps ) }
							alt={ alt_text } // eslint-disable-line camelcase
							style={ {
								objectFit: 'cover',
								objectPosition: 'center center',
								pointerEvents: 'initial',
							} }
						/>
					</div>

					<div
						className="shpimg_aspect shpimg__dots-list"
						style={ { paddingBottom: `${ mediaPaddingBottom }%` } }
					>
						<ul>
							{ ! hidePopovers &&
								Array.isArray( dots ) &&
								dots.map( ( dot ) => (
									<PopoverDot
										key={ dot.id }
										{ ...dot }
										onRemove={ () =>
											handleOnRemove( dot.id )
										}
										onChange={ () => handleOnChange( dot ) }
										editable={ editable }
										showNoProductDataMessage={ ! editable }
										postType={ postType }
									/>
								) ) }
						</ul>
					</div>
				</div>
			</div>
		);
	}
);

export default View;
