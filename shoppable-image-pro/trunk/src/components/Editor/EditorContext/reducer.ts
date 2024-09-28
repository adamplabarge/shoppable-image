import { Dot, Dots, Post } from 'common/types';

export type State = {
  newDot: Dot | null;
  editingDot: Dot | null;
  updatedDots: Dots | null;
  selectedProduct: Post | null;
  isAddingDot: boolean;
  isHidePopovers: boolean;
  isDropEvent: boolean;
  showModal: boolean;
  showEditModal: boolean;
  showSearchModal: boolean;
  clickXY: [number, number];
};

export const initialState: State = {
  newDot: null,
  editingDot: null,
  updatedDots: null,
  selectedProduct: null,
  isAddingDot: false,
  isHidePopovers: false,
  isDropEvent: false,
  showModal: false,
  showEditModal: false,
  showSearchModal: false,
  clickXY: [0, 0],
};

type Action =
  | { type: 'SET_NEW_DOT'; payload: Dot | null }
  | { type: 'SET_EDITING_DOT'; payload: Dot | null }
  | { type: 'SET_UPDATED_DOTS'; payload: Dots | null }
  | { type: 'SET_SELECTED_PRODUCT'; payload: Post | null }
  | { type: 'SET_IS_ADDING_DOT'; payload: boolean }
  | { type: 'SET_IS_HIDE_POPOVERS'; payload: boolean }
  | { type: 'SET_IS_DROP_EVENT'; payload: boolean }
  | { type: 'SET_SHOW_MODAL'; payload: boolean }
  | { type: 'SET_SHOW_EDIT_MODAL'; payload: boolean }
  | { type: 'SET_SHOW_SEARCH_MODAL'; payload: boolean }
  | { type: 'SET_CLICK_XY'; payload: [number, number] };

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_NEW_DOT':
      return { ...state, newDot: action.payload };
    case 'SET_EDITING_DOT':
      return { ...state, editingDot: action.payload };
    case 'SET_UPDATED_DOTS':
      return { ...state, updatedDots: action.payload };
    case 'SET_SELECTED_PRODUCT':
      return { ...state, selectedProduct: action.payload };
    case 'SET_IS_ADDING_DOT':
      return { ...state, isAddingDot: action.payload };
    case 'SET_IS_HIDE_POPOVERS':
      return { ...state, isHidePopovers: action.payload };
    case 'SET_IS_DROP_EVENT':
      return { ...state, isDropEvent: action.payload };
    case 'SET_SHOW_MODAL':
      return { ...state, showModal: action.payload };
    case 'SET_SHOW_EDIT_MODAL':
      return { ...state, showEditModal: action.payload };
    case 'SET_SHOW_SEARCH_MODAL':
      return { ...state, showSearchModal: action.payload };
    case 'SET_CLICK_XY':
      return { ...state, clickXY: action.payload };
    default:
      return state;
  }
};
