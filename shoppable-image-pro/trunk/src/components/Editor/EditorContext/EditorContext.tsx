import {
	createContext,
	useContext,
	useRef,
	LegacyRef,
	MouseEvent,
	useEffect,
	useReducer,
} from '@wordpress/element';
import {
	EditorMediaContext,
	EditorMediaProviderProps,
} from '../EditorMediaProvider';
import { Dots, Post, Dot, PostTypeMedia } from 'common/types';
import { useImageCoordinates, useMedia, useDots } from '../hooks';
import { OnSearchSelectFn } from 'components/SearchModal/Search';
import { DragEndEvent } from '@dnd-kit/core';
import { reducer, initialState, State, ACTIONS } from './reducer';
import { log } from 'common/utils';

export type EditorContextProps = {
	imgRef: React.RefObject< HTMLImageElement > | LegacyRef< HTMLImageElement > | null;
	dots: Dots;
	postId: Post[ 'id' ];

	// Actions
	onSelectMedia: ( media: PostTypeMedia ) => void;
	onSearchSelect: OnSearchSelectFn;
	onEditDot: ( dotId: number ) => void;
	onViewClick: ( e: MouseEvent< HTMLImageElement > ) => void;
	onRemoveDot: ( dotId: number ) => void;
	closeEditModal: () => void;
	saveEditModal: ( editedDot: Dot ) => void;
	closeSearchModal: () => void;
	closeModal: () => void;
	captureDropEvent: ( e: DragEndEvent, id: Dot[ 'id' ] ) => void;
	addingDot: ( isAdding: boolean ) => void;
} & State &
	Omit< EditorMediaProviderProps, 'setCurrentMedia' >;

export type EditorProviderProps = {
	children: React.ReactNode;
	attributes: {
		dots: Dots;
	};
	setAttributes: ( arg0: { dots: Dots } ) => void;
	context: {
		postId: number;
	};
};

const EditorContext =
	createContext< Partial< EditorContextProps > >( initialState );

const EditorProvider: React.FC< EditorProviderProps > = ( {
	children,
	attributes,
	setAttributes,
	context,
} ) => {
	// Attributes and context.
	const { dots } = attributes;
	const { postId } = context;

	// Create ref for image element.
	const imgRef = useRef<HTMLImageElement>(null);

	// EditorMediaContext.
	const { hasResolved, currentMedia, setCurrentMedia } =
		useContext( EditorMediaContext );

	// UseReducer for local state.
	const [ state, dispatch ] = useReducer( reducer, initialState );

	// Hooks.
	const { createNewDot, setAttributeDots } = useDots( dots, setAttributes );
	const { onSelectMedia } = useMedia( setCurrentMedia );
	const { captureClickXY, resetClickXY } = useImageCoordinates(
		imgRef,
		dispatch
	);

	// Handle the drop event.
	const handleCaptureDropEvent = ( e: DragEndEvent, id: Dot[ 'id' ] ) => {
		const dot = dots.find( ( d ) => d.id === id );
		if ( dot ) {
			const activatorEvent = e.activatorEvent as unknown as MouseEvent;
			const event = {
				...activatorEvent,
				pageX: activatorEvent.pageX + e.delta.x,
				pageY: activatorEvent.pageY + e.delta.y,
			};
			dispatch( { type: ACTIONS.SET_IS_DROP_EVENT, payload: true } );
			dispatch( { type: ACTIONS.SET_EDITING_DOT, payload: dot } );
			captureClickXY( event as React.MouseEvent< HTMLImageElement > );
		}
	};

	// Handle the View click. This captures the click coordinates.
	const handleOnViewClick = ( e: React.MouseEvent< HTMLImageElement > ) => {
		if ( ! state.isAddingDot ) return;
		captureClickXY( e );
	};

	// Handle the search select. This sets the selected product.
	const handleOnSearchSelect: OnSearchSelectFn = ( post: Post ) => {
		dispatch( { type: ACTIONS.SET_SELECTED_PRODUCT, payload: post } );
	};

	// Handle the remove dot.
	const handleOnRemoveDot = ( dotId: number ) => {
		const newDots = dots.filter( ( dot ) => dot.id !== dotId );
		dispatch( { type: ACTIONS.SET_UPDATED_DOTS, payload: newDots } );
	};

	// Handle the edit dot. This sets the editing dot.
	const handleOnEditDot = ( dotId: number ) => {
		const dot = dots.find( ( d ) => d.id === dotId );
		if ( dot ) {
			dispatch( { type: ACTIONS.SET_EDITING_DOT, payload: dot } );
			dispatch( { type: ACTIONS.SET_IS_HIDE_POPOVERS, payload: true } );
			dispatch( { type: ACTIONS.SET_SHOW_MODAL, payload: true } );
			dispatch( { type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: true } );
			dispatch( { type: ACTIONS.SET_IS_EDITING_DOT, payload: true } );
		}
	};

	// Handle the close edit modal.
	const handleCloseEditModal = () => {
		dispatch( { type: ACTIONS.SET_EDITING_DOT, payload: null } );
		dispatch( { type: ACTIONS.SET_IS_HIDE_POPOVERS, payload: false } );
		dispatch( { type: ACTIONS.SET_SHOW_MODAL, payload: false } );
		dispatch( { type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: false } );
		dispatch( { type: ACTIONS.SET_IS_EDITING_DOT, payload: false } );
		dispatch( { type: ACTIONS.SET_SELECTED_PRODUCT, payload: null } );
	};

	// Handle the save edit modal.
	const handleSaveEditModal = ( editedDot: Dot ) => {
		const existingDot = dots.find( ( dot ) => dot.id === editedDot.id );

		if ( existingDot ) {
			const editedDots = dots.map( ( dot ) =>
				dot.id === editedDot.id ? editedDot : dot
			);
			dispatch( { type: ACTIONS.SET_UPDATED_DOTS, payload: editedDots } );
		} else {
			dispatch( {
				type: ACTIONS.SET_UPDATED_DOTS,
				payload: [ ...dots, editedDot ],
			} );
		}

		handleCloseEditModal();
	};

	// Handle the close search modal.
	const handleCloseSearchModal = () => {
		dispatch( { type: ACTIONS.SET_SHOW_SEARCH_MODAL, payload: false } );
		dispatch( { type: ACTIONS.SET_SHOW_MODAL, payload: false } );
		dispatch( { type: ACTIONS.SET_SELECTED_PRODUCT, payload: null } );
		dispatch( { type: ACTIONS.SET_IS_ADDING_DOT, payload: false } );
		resetClickXY();
	};

	// Handle the close modal.
	const handleCloseModal = () => {
		handleCloseEditModal();
		handleCloseSearchModal();
	};

	// Handle the adding dot.
	const handleAddDot = ( isAdding: boolean ) => {
		dispatch( { type: ACTIONS.SET_IS_ADDING_DOT, payload: isAdding } );
	};

	// Adding dot and on view click
	useEffect( () => {
		if ( state.isAddingDot ) {
			const [ x, y ] = state.clickXY || [ 0, 0 ];
			const shouldShowSearchModal =
				state.isAddingDot && x && y && ! state.showSearchModal;
			if ( shouldShowSearchModal ) {
				dispatch( { type: ACTIONS.SET_SHOW_MODAL, payload: true } );
				dispatch( {
					type: ACTIONS.SET_SHOW_SEARCH_MODAL,
					payload: true,
				} );
			}
		}
	}, [ state.isAddingDot, state.clickXY, state.showSearchModal ] );

	// Create the dot when selected product is set new dot.
	useEffect( () => {
		if (
			state.isAddingDot &&
			state.selectedProduct &&
			state.clickXY[ 0 ] !== 0 &&
			state.clickXY[ 1 ] !== 0
		) {
			// Create new dot.
			const dot = createNewDot( state.clickXY, state.selectedProduct.id );

			// Set editing dot. This will open the edit modal.
			dispatch( { type: ACTIONS.SET_EDITING_DOT, payload: dot } );
			dispatch( { type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: true } );
			dispatch( { type: ACTIONS.SET_IS_EDITING_DOT, payload: true } );

			// Close search modal and stop addeding dot.
			dispatch( { type: ACTIONS.SET_SHOW_SEARCH_MODAL, payload: false } );
			dispatch( { type: ACTIONS.SET_IS_ADDING_DOT, payload: false } );

			// Reset click XY.
			resetClickXY();
		}
	}, [
		state.selectedProduct,
		state.isAddingDot,
		state.clickXY,
		dots,
		resetClickXY,
		createNewDot,
	] );

	// When drop event is captured and editing dot is set, update the dots attribute.
	useEffect( () => {
		if ( state.isDropEvent && state.editingDot ) {
			dispatch( { type: ACTIONS.SET_IS_DROP_EVENT, payload: false } );
			const nextDots = dots.map( ( dot ) => {
				if ( dot.id === state?.editingDot?.id ) {
					const updatedDot = {
						...state.editingDot,
						x: state.clickXY[ 0 ],
						y: state.clickXY[ 1 ],
					};
					return updatedDot;
				}
				return dot;
			} );
			dispatch( { type: ACTIONS.SET_UPDATED_DOTS, payload: nextDots } );
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ state.isDropEvent, state.editingDot, state.clickXY, dots ] );

	// This is the only trigger for updating the dots attribute.
	useEffect( () => {
		if ( Array.isArray( state.updatedDots ) ) {
			setAttributeDots( state.updatedDots );
			dispatch( { type: ACTIONS.SET_UPDATED_DOTS, payload: null } );
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ state.updatedDots ] );

	// Log state and dots.
	useEffect( () => {
		log( 'State', state );
		log( 'Dots', dots );
	}, [ state, dots ] );

	return (
		<EditorContext.Provider
			value={
				{
					...state,
					imgRef,
					editingDot: state.editingDot,
					currentMedia,
					dots,
					postId,
					hasResolved,
					closeSearchModal: handleCloseSearchModal,
					onSearchSelect: handleOnSearchSelect,
					onEditDot: handleOnEditDot,
					closeEditModal: handleCloseEditModal,
					saveEditModal: handleSaveEditModal,
					captureDropEvent: handleCaptureDropEvent,
					closeModal: handleCloseModal,
					addingDot: handleAddDot,
					onViewClick: handleOnViewClick,
					onSelectMedia,
					onRemoveDot: handleOnRemoveDot,
				} as EditorContextProps
			}
		>
			{ children }
		</EditorContext.Provider>
	);
};

export { EditorContext, EditorProvider };
