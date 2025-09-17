/**
 * The View component.
 *
 * This component shows the selected Media and shoppale image dots.
 */
import React, { LegacyRef, useContext } from 'react';
import PopoverDot from 'components/PopoverDot';
import { Dot, PostTypeMedia } from 'common/types';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import {
	EditorContext,
	EditorContextProps,
} from 'components/Editor/EditorContext';

export type ViewProps = {
	media: PostTypeMedia | null;
	dots: Dot[];
	onClick?: React.MouseEventHandler< HTMLImageElement >;
	onRemove?: ( id: Dot[ 'id' ] ) => void;
	onEdit?: ( dot: Dot[ 'id' ] ) => void;
	editable?: boolean;
	isHidePopovers?: boolean;
	postType: string;
	draggable?: boolean;
};

/**
 * The View component.
 */
export const View = React.forwardRef< HTMLImageElement, ViewProps >(
	(
		{
			media = {
				source_url: '',
				url: '',
			},
			dots = [],
			onClick,
			onRemove,
			onEdit,
			editable = false,
			isHidePopovers = false,
			postType,
			draggable = false,
		},
		ref
	) => {
		const { captureDropEvent } = useContext< EditorContextProps >(
			EditorContext as React.Context< EditorContextProps >
		);

		// If there is no media, return an empty fragment.
		if ( ! media ) {
			return null;
		}

		// Get the media details and alt text.
		const {
			// eslint-disable-next-line camelcase
			media_details = {
				height: 1,
				width: 1,
			},
			alt_text = '', // eslint-disable-line camelcase
		} = media as PostTypeMedia;

		// Get the height and width from the media details.
		const { height, width } = media_details; // eslint-disable-line camelcase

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
		 * @param id
		 */
		const handleOnRemove = ( id: number ) => {
			if ( onRemove instanceof Function ) {
				onRemove( id );
			}
		};

		/**
		 * Handle the on change event.
		 * @param id
		 */
		const handleOnEdit = ( id: Dot[ 'id' ] ) => {
			if ( onEdit instanceof Function ) {
				onEdit( id );
			}
		};

		const handleDragEnd = ( event: DragEndEvent ) => {
			const id = parseInt(
				( event.active.id as string ).split( '-' )[ 1 ]
			);
			captureDropEvent( event, id );
		};

		return (
			<DndContext onDragEnd={ handleDragEnd }>
				<div className="shpimg shpimg-editor shpimg-editor-view">
					<div className="shpimg__wrapper">
						<div
							className="shpimg__aspect shpimg__image"
							style={ {
								paddingBottom: `${ mediaPaddingBottom }%`,
								overflow: 'hidden',
								pointerEvents: 'initial',
							} }
						>
							<img
								className={ `wp-image` }
								src={ url }
								width={ width }
								height={ height }
								{ ...( editable && editableProps ) }
								alt={ alt_text } // eslint-disable-line camelcase
								ref={ ref as LegacyRef< HTMLImageElement > } // Add the ref prop with the correct type
								style={ { pointerEvents: 'initial' } }
							/>
						</div>
						<div
							className="shpimg_aspect shpimg__dots-list"
							style={ {
								paddingBottom: `${ mediaPaddingBottom }%`,
							} }
						>
							<ul>
								{ ! isHidePopovers && Array.isArray(dots) &&
									dots.map( ( dot ) => (
										<PopoverDot
											key={ `${ dot.id }-${ dot.x }-${ dot.y }` }
											{ ...dot }
											onRemove={ () =>
												handleOnRemove( dot.id )
											}
											onEdit={ () =>
												handleOnEdit( dot.id )
											}
											editable={ editable }
											postType={ postType }
											draggable={ draggable }
										/>
									) ) }
							</ul>
						</div>
					</div>
				</div>
			</DndContext>
		);
	}
);
