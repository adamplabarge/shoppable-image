import {
	createContext,
	useContext,
	useRef,
	LegacyRef,
	MouseEvent,
	useEffect,
	useReducer
} from 'react';
import {
	EditorMediaContext,
  EditorMediaProviderProps
} from '../EditorMediaProvider';
import { Dots, Post, Dot, PostTypeMedia } from 'common/types';
import { useImageCoordinates, useMedia, useDots } from '../hooks';
import { OnSearchSelectFn } from 'components/SearchModal/Search';
import { DragEndEvent } from '@dnd-kit/core';
import { reducer, initialState, State, ACTIONS } from './reducer';
import { log } from 'common/utils';

export type EditorContextProps = {
  imgRef: LegacyRef<HTMLImageElement>;
  dots: Dots;
  postId: Post['id'];
  
  // Actions
  onSelectMedia: (media: PostTypeMedia) => void;
  onSearchSelect: OnSearchSelectFn;
  onEditDot: (dotId: number) => void;
  onViewClick: (e: MouseEvent<HTMLImageElement>) => void;
  onRemoveDot: (dotId: number) => void;
  closeEditModal: () => void;
  saveEditModal: (editedDot: Dot) => void;
  closeSearchModal: () => void;
  closeModal: () => void;
  captureDropEvent: (e: DragEndEvent, id: Dot['id']) => void;
  addingDot: (isAdding: boolean) => void;
} & State & Omit<EditorMediaProviderProps, 'setCurrentMedia'>;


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

const EditorContext = createContext<Partial<EditorContextProps>>(initialState);

const EditorProvider: React.FC<EditorProviderProps> = ({ children, attributes, setAttributes, context }) => {
  // Attributes and context.
  const { dots } = attributes;
  const { postId } = context;

  // Create ref for image element.
  const imgRef = useRef<HTMLImageElement>(null);

  // EditorMediaContext.
  const { hasResolved, currentMedia, setCurrentMedia } = useContext(EditorMediaContext);

  // UseReducer for local state.
  const [state, dispatch] = useReducer(reducer, initialState);
  
  useEffect(() => {
    log('state', state);
  }, [state]) 
  
  // Hooks.
  const { createNewDot, setAttributeDots } = useDots(dots, setAttributes);
  const { onSelectMedia } = useMedia(setCurrentMedia);
  const { captureClickXY, resetClickXY } = useImageCoordinates(imgRef, dispatch);

  // Dispatch actions for state changes.
  const handleCaptureDropEvent = (e: DragEndEvent, id: Dot['id']) => {
    const dot = dots.find(d => d.id === id);
    if (dot) {
      const activatorEvent = e.activatorEvent as unknown as MouseEvent;
      const event = {
        ...activatorEvent,
        pageX: activatorEvent.pageX + e.delta.x,
        pageY: activatorEvent.pageY + e.delta.y,
      };
      dispatch({ type: ACTIONS.SET_IS_DROP_EVENT, payload: true });
      dispatch({ type: ACTIONS.SET_EDITING_DOT, payload: dot });
      captureClickXY(event as React.MouseEvent<HTMLImageElement>);
    }
  };

  const handleOnViewClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!state.isAddingDot) return;
    captureClickXY(e);
  };

  const handleOnSearchSelect: OnSearchSelectFn = (post: Post) => {
    dispatch({ type: ACTIONS.SET_SELECTED_PRODUCT, payload: post });
  };

  const handleOnRemoveDot = (dotId: number) => {
    const newDots = dots.filter(dot => dot.id !== dotId);
    dispatch({ type: ACTIONS.SET_UPDATED_DOTS, payload: newDots });
  };

  const handleOnEditDot = (dotId: number) => {
    const dot = dots.find(d => d.id === dotId);
    if (dot) {
      dispatch({ type: ACTIONS.SET_EDITING_DOT, payload: dot });
      dispatch({ type: ACTIONS.SET_IS_HIDE_POPOVERS, payload: true });
      dispatch({ type: ACTIONS.SET_SHOW_MODAL, payload: true });
      dispatch({ type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: true });
    }
  };

  const handleCloseEditModal = () => {
    dispatch({ type: ACTIONS.SET_EDITING_DOT, payload: null });
    dispatch({ type: ACTIONS.SET_IS_HIDE_POPOVERS, payload: false });
    dispatch({ type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: false });
    dispatch({ type: ACTIONS.SET_SHOW_MODAL, payload: false });

    if (state.isAddingDot) {
      dispatch({ type: ACTIONS.SET_IS_ADDING_DOT, payload: false });
      dispatch({ type: ACTIONS.SET_SELECTED_PRODUCT, payload: null });
      resetClickXY();
    }
  };

  const handleSaveEditModal = (editedDot: Dot) => {
    const newDots = dots.map(dot => (dot.id === editedDot.id ? editedDot : dot));
    dispatch({ type: ACTIONS.SET_UPDATED_DOTS, payload: newDots });
    handleCloseEditModal();
  };

  const handleCloseSearchModal = () => {
    dispatch({ type: ACTIONS.SET_SHOW_SEARCH_MODAL, payload: false });
    dispatch({ type: ACTIONS.SET_SHOW_MODAL, payload: false });
    dispatch({ type: ACTIONS.SET_SELECTED_PRODUCT, payload: null });
    dispatch({ type: ACTIONS.SET_IS_ADDING_DOT, payload: false });
    resetClickXY();
  };

  const handleCloseModal = () => {
    dispatch({ type: ACTIONS.SET_SHOW_MODAL, payload: false });
  };

	const handleAddDot = (isAdding: boolean) => {
		dispatch({ type: ACTIONS.SET_IS_ADDING_DOT, payload: isAdding });
	};

  // Adding dot and on view click
  useEffect(() => {
    if (state.isAddingDot) {
      const [x, y] = state.clickXY || [0, 0];
      const shouldShowSearchModal = state.isAddingDot && x && y && !state.showSearchModal;
      if (shouldShowSearchModal) {
        dispatch({ type: ACTIONS.SET_SHOW_MODAL, payload: true });
        dispatch({ type: ACTIONS.SET_SHOW_SEARCH_MODAL, payload: true });
      }
    }
  }, [state.isAddingDot, state.clickXY, state.showSearchModal]);

	// Create the dot when selected product is set new dot.
	useEffect( () => {
		if ( state.isAddingDot && state.selectedProduct && state.clickXY[0] !== 0 && state.clickXY[1] !== 0 ) {
			// Can't set setAttributes here because it will cause infinite loop.
      const dot = createNewDot( state.clickXY, state.selectedProduct.id );
      dispatch({ type: ACTIONS.SET_NEW_DOT, payload: dot });

      dispatch({ type: ACTIONS.SET_EDITING_DOT, payload: dot });
      dispatch({ type: ACTIONS.SET_SHOW_SEARCH_MODAL, payload: false });
      dispatch({ type: ACTIONS.SET_SHOW_EDIT_MODAL, payload: true });
      dispatch({ type: ACTIONS.SET_IS_ADDING_DOT, payload: false });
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

	// When a new dot is set, update the dots attribute.
	useEffect( () => {
		if ( state.newDot ) {
			setAttributeDots( state.newDot );
      dispatch({ type: ACTIONS.SET_NEW_DOT, payload: null });
		}
	}, [ state.newDot ] );

	// When drop event is captured and editing dot is set, update the dots attribute.
	useEffect( () => {
		if ( state.isDropEvent && state.editingDot ) {
      dispatch({ type: ACTIONS.SET_IS_DROP_EVENT, payload: false });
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
      dispatch({ type: ACTIONS.SET_UPDATED_DOTS, payload: nextDots });
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ state.isDropEvent, state.editingDot, state.clickXY, dots ] );

	// When updated dots is set, update the dots attribute.
	useEffect( () => {
		if ( state.updatedDots && state.updatedDots.length > 0 ) {
			setAttributeDots( state.updatedDots );
      dispatch({ type: ACTIONS.SET_UPDATED_DOTS, payload: null });
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ state.updatedDots ] );

	return (
    <EditorContext.Provider value={{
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
      onRemoveDot: handleOnRemoveDot
    } as EditorContextProps}>
      {children}
    </EditorContext.Provider>
  );
};

export { EditorContext, EditorProvider };
