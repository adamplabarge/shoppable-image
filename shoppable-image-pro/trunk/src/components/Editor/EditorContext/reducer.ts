import { Dot, Dots, Post } from 'common/types';
import { log } from 'common/utils';

export const ACTIONS = {
  SET_EDITING_DOT: 'SET_EDITING_DOT',
  SET_UPDATED_DOTS: 'SET_UPDATED_DOTS',
  SET_SELECTED_PRODUCT: 'SET_SELECTED_PRODUCT',
  SET_IS_ADDING_DOT: 'SET_IS_ADDING_DOT',
  SET_IS_EDITING_DOT: 'SET_IS_EDITING_DOT',
  SET_IS_HIDE_POPOVERS: 'SET_IS_HIDE_POPOVERS',
  SET_IS_DROP_EVENT: 'SET_IS_DROP_EVENT',
  SET_SHOW_MODAL: 'SET_SHOW_MODAL',
  SET_SHOW_EDIT_MODAL: 'SET_SHOW_EDIT_MODAL',
  SET_SHOW_SEARCH_MODAL: 'SET_SHOW_SEARCH_MODAL',
  SET_CLICK_XY: 'SET_CLICK_XY',
} as const;

export type State = {
  editingDot: Dot | null;
  updatedDots: Dots | null;
  selectedProduct: Post | null;
  isAddingDot: boolean;
  isEditingDot: boolean;
  isHidePopovers: boolean;
  isDropEvent: boolean;
  showModal: boolean;
  showEditModal: boolean;
  showSearchModal: boolean;
  clickXY: [number, number];
};

export const initialState: State = {
  editingDot: null,
  updatedDots: null,
  selectedProduct: null,
  isAddingDot: false,
  isEditingDot: false,
  isHidePopovers: false,
  isDropEvent: false,
  showModal: false,
  showEditModal: false,
  showSearchModal: false,
  clickXY: [0, 0],
};

export type Action =
  | { type: typeof ACTIONS.SET_EDITING_DOT; payload: Dot | null }
  | { type: typeof ACTIONS.SET_UPDATED_DOTS; payload: Dots | null }
  | { type: typeof ACTIONS.SET_SELECTED_PRODUCT; payload: Post | null }
  | { type: typeof ACTIONS.SET_IS_ADDING_DOT; payload: boolean }
  | { type: typeof ACTIONS.SET_IS_EDITING_DOT; payload: boolean }
  | { type: typeof ACTIONS.SET_IS_HIDE_POPOVERS; payload: boolean }
  | { type: typeof ACTIONS.SET_IS_DROP_EVENT; payload: boolean }
  | { type: typeof ACTIONS.SET_SHOW_MODAL; payload: boolean }
  | { type: typeof ACTIONS.SET_SHOW_EDIT_MODAL; payload: boolean }
  | { type: typeof ACTIONS.SET_SHOW_SEARCH_MODAL; payload: boolean }
  | { type: typeof ACTIONS.SET_CLICK_XY; payload: [number, number] };

export const reducer = (state: State, action: Action): State => {
  log('action', action);

  switch (action.type) {
    case ACTIONS.SET_EDITING_DOT:
      return { ...state, editingDot: action.payload };
    case ACTIONS.SET_UPDATED_DOTS:
      return { ...state, updatedDots: action.payload };
    case ACTIONS.SET_SELECTED_PRODUCT:
      return { ...state, selectedProduct: action.payload };
    case ACTIONS.SET_IS_ADDING_DOT:
      return { ...state, isAddingDot: action.payload };
    case ACTIONS.SET_IS_EDITING_DOT:
      return { ...state, isEditingDot: action.payload };
    case ACTIONS.SET_IS_HIDE_POPOVERS:
      return { ...state, isHidePopovers: action.payload };
    case ACTIONS.SET_IS_DROP_EVENT:
      return { ...state, isDropEvent: action.payload };
    case ACTIONS.SET_SHOW_MODAL:
      return { ...state, showModal: action.payload };
    case ACTIONS.SET_SHOW_EDIT_MODAL:
      return { ...state, showEditModal: action.payload };
    case ACTIONS.SET_SHOW_SEARCH_MODAL:
      return { ...state, showSearchModal: action.payload };
    case ACTIONS.SET_CLICK_XY:
      return { ...state, clickXY: action.payload };
    default:
      return state;
  }
};