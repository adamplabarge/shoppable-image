/**
 * The View component.
 *
 * This component shows the selected Media and shoppale image dots.
 */
import React, { LegacyRef, useContext, useState } from 'react';
import PopoverDot from 'components/PopoverDot';
import { Dot, PostTypeMedia } from 'common/types';
import {
	DndContext,
	DragEndEvent,
	DragStartEvent,
	DragOverlay,
} from '@dnd-kit/core';
import {
	EditorContext,
	EditorContextProps,
} from 'components/Editor/EditorContext';
import { getMediaDimensions } from './utils';

type ViewProps = {
	media: PostTypeMedia | null;
	dots: Dot[];
	onClick?: ( event: React.MouseEvent< HTMLImageElement > ) => void;
	onRemove?: ( id: number ) => void;
	onEdit?: ( id: Dot[ 'id' ] ) => void;
	editable?: boolean;
	isHidePopovers?: boolean;
	postType: string;
	draggable?: boolean;
};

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

		const [ activeDot, setActiveDot ] = useState< Dot | null >( null );

		if ( ! media ) {
			return null;
		}

		const { height, width } = getMediaDimensions( media );
		const { alt_text = '' } = media as PostTypeMedia;

		const mediaPaddingBottom = ( ( height - width ) / width + 1 ) * 100;
		const url = media?.source_url || media?.url;

		const editableProps = {
			ref,
			onClick,
		};

		const handleOnRemove = ( id: number ) => {
			onRemove?.( id );
		};

		const handleOnEdit = ( id: Dot[ 'id' ] ) => {
			onEdit?.( id );
		};

		const handleDragStart = ( event: DragStartEvent ) => {
			const id = parseInt(
				( event.active.id as string ).split( '-' )[ 1 ],
				10
			);

			const dot = dots.find( ( d ) => d.id === id ) || null;
			setActiveDot( dot );
		};

		const handleDragEnd = ( event: DragEndEvent ) => {
			if ( ! event.active ) {
				setActiveDot( null );
				return;
			}

			const id = parseInt(
				( event.active.id as string ).split( '-' )[ 1 ],
				10
			);

			captureDropEvent( event, id );
			setActiveDot( null );
		};

		return (
			<DndContext
				onDragStart={ handleDragStart }
				onDragEnd={ handleDragEnd }
			>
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
								className="wp-image"
								src={ url }
								width={ width }
								height={ height }
								{ ...( editable && editableProps ) }
								alt={ alt_text }
								ref={ ref as LegacyRef< HTMLImageElement > }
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
								{ ! isHidePopovers &&
									Array.isArray( dots ) &&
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
								<DragOverlay dropAnimation={ null }>
									{ activeDot ? (
										<li
											className={ `shpimg__dot-wrap shpimg-img__dot--${ activeDot.id } shpimg__dot--overlay` }
											style={ {
												position: 'relative',
												top: 0,
												left: 0,
											} }
											key={ `overlay-${ activeDot.id }` }
										>
											<PopoverDot
												{ ...activeDot }
												editable={ false }
												draggable={ false }
												postType={ postType }
												isOverlay
											/>
										</li>
									) : null }
								</DragOverlay>
							</ul>
						</div>
					</div>
				</div>
			</DndContext>
		);
	}
);
