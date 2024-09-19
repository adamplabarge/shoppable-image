import {
	createContext,
	useContext,
	useState,
	useRef,
	LegacyRef,
	MouseEvent,
	useEffect,
} from 'react';
import {
	EditorMediaContext,
	EditorMediaProviderProps,
} from '../EditorMediaProvider';
import { Dots, Post, Dot, PostTypeMedia } from 'common/types';
import { useImageCoordinates, useMedia, useDots } from '../hooks';
import { OnSearchSelectFn } from 'components/SearchModal/Search';
import { DragEndEvent } from '@dnd-kit/core';

export type EditorContextProps = {
	showMediaUpload: boolean;
	isLoading: boolean;
	hasCurrentMedia: boolean;
	isAddingDot: boolean;
	imgRef: LegacyRef< HTMLImageElement >;
	currentMedia: EditorMediaProviderProps[ 'currentMedia' ];
	dots: Dots;
	postId: Post[ 'id' ];
	isHidePopovers: boolean;
	showSearchModal: boolean;
	showEditModal: boolean;
	editingDot: Dot | null;
	setIsAddingDot: React.Dispatch< React.SetStateAction< boolean > >;
	handleOnSelectMedia: ( media: PostTypeMedia ) => void;
	handleCaptureClickXY: ( e: MouseEvent< HTMLImageElement > ) => void;
	handleOnRemoveDot: ( dotId: number ) => void;
	handleOnEditDot: ( dotId: number ) => void;
	onSearchSelect: OnSearchSelectFn;
	handleCloseEditModal: () => void;
	handleCloseSearchModal: () => void;
	handleSaveEditModal: ( editedDot: Dot ) => void;
	handleCaptureDropEvent: ( e: DragEndEvent, id: Dot[ 'id' ] ) => void;
};

const EditorContext = createContext< EditorContextProps >(
	{} as EditorContextProps
);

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
	const imgRef = useRef< HTMLImageElement >( null );

	// EditorMediaContext.
	const { hasResolved, currentMedia, setCurrentMedia } =
		useContext< EditorMediaProviderProps >( EditorMediaContext );

	// Local state for context.
	const [ newDot, setNewDot ] = useState< Dot | null >( null );
	const [ isAddingDot, setIsAddingDot ] = useState( false );
	const [ showSearchModal, setShowSearchModal ] = useState( false );
	const [ selectedProduct, setSelectedProduct ] = useState< Post | null >(
		null
	);
	const [ isHidePopovers, setIsHidePopovers ] = useState( false );
	const [ showEditModal, setShowEditModal ] = useState( false );
	const [ editingDot, setEditingDot ] = useState< Dot | null >( null );
	const [ isDropEvent, setIsDropEvent ] = useState( false );
	const [ updatedDots, setUpdatedDots ] = useState< Dots | null >( null );

	// Hooks.
	const { createNewDot, setAttributeDots } = useDots( dots, setAttributes );
	const { handleOnSelectMedia } = useMedia( setCurrentMedia );
	const { captureClickXY, clickXY, resetClickXY } =
		useImageCoordinates( imgRef );

	// Capture drop event on image.
	const handleCaptureDropEvent = ( e: DragEndEvent, id: Dot[ 'id' ] ) => {
		const dot = dots.find( ( d ) => d.id === id );
		if ( dot ) {
			const activatorEvent = e.activatorEvent as unknown as MouseEvent;
			const event = {
				...activatorEvent,
				pageX: activatorEvent.pageX + e.delta.x,
				pageY: activatorEvent.pageY + e.delta.y,
			} as React.MouseEvent< HTMLImageElement > | PointerEvent;

			setIsDropEvent( true );
			setEditingDot( dot );
			captureClickXY( event );
		}
	};

	// Capture click event on image.
	const handleCaptureClickXY = ( e: MouseEvent< HTMLImageElement > ) => {
		if ( ! isAddingDot ) {
			return;
		}
		captureClickXY( e );
	};

	// Set selected product.
	const onSearchSelect = ( post: Post ) => {
		setSelectedProduct( post );
	};

	// Remove dot.
	const handleOnRemoveDot = ( dotId: number ) => {
		const newDots = dots.filter( ( dot ) => dot.id !== dotId );
		setAttributeDots( newDots );
	};

	// Edit dot.
	const handleOnEditDot = ( dotId: number ) => {
		const dot = dots.find( ( d: Dot ) => d.id === dotId );
		if ( dot ) {
			setEditingDot( dot );
			setIsHidePopovers( true );
			setShowEditModal( true );
		} else {
			// TODO: Handle error.
		}
	};

	// Close edit modal.
	const handleCloseEditModal = () => {
		setEditingDot( null );
		setIsHidePopovers( false );
		setShowEditModal( false );
	};

	// Save edited dot.
	const handleSaveEditModal = ( editedDot: Dot ) => {
		const newDots = dots.map( ( dot ) => {
			if ( dot.id === editedDot.id ) {
				return editedDot;
			}
			return dot;
		} );
		setAttributeDots( newDots );
		handleCloseEditModal();
	};
	
	// Close search modal.
	const handleCloseSearchModal = () => {
		setShowSearchModal( false );
	};

	// Show search modal when adding dot, clickXY is set and search modal is not shown.
	useEffect( () => {
		const [ x, y ] = clickXY || [ 0, 0 ];
		const shouldShowSearchModal =
			isAddingDot && x && y && ! showSearchModal;
		if ( shouldShowSearchModal ) {
			setShowSearchModal( true );
		}
	}, [ isAddingDot, clickXY, showSearchModal ] );

	// Create the dot when selected product is set new dot.
	useEffect( () => {
		if ( isAddingDot && selectedProduct ) {
			setShowSearchModal( false );
			setIsAddingDot( false );
			setSelectedProduct( null );
			const dot = createNewDot( clickXY, selectedProduct.id );
			// Can't set setAttributes here because it will cause infinite loop.
			setNewDot( dot );
			resetClickXY();
		}
	}, [
		selectedProduct,
		isAddingDot,
		clickXY,
		dots,
		resetClickXY,
		createNewDot,
	] );

	// When a new dot is set, update the dots attribute.
	useEffect( () => {
		if ( newDot ) {
			setAttributeDots( newDot );
			setNewDot( null );
		}
	}, [ newDot, setNewDot ] );

	// When drop event is captured and editing dot is set, update the dots attribute.
	useEffect( () => {
		if ( isDropEvent && editingDot ) {
			setIsDropEvent( false );
			const nextDots = dots.map( ( dot ) => {
				if ( dot.id === editingDot.id ) {
					const updatedDot = {
						...editingDot,
						x: clickXY[ 0 ],
						y: clickXY[ 1 ],
					};
					return updatedDot;
				}
				return dot;
			} );
			setUpdatedDots( nextDots );
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ isDropEvent, editingDot, clickXY, dots ] );

	// When updated dots is set, update the dots attribute.
	useEffect( () => {
		if ( updatedDots && updatedDots.length > 0 ) {
			setAttributeDots( updatedDots );
			setUpdatedDots( null );
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ updatedDots ] );

	const editorContext = {
		showMediaUpload: hasResolved && ! currentMedia ? true : false,
		isLoading: ! hasResolved,
		hasCurrentMedia: hasResolved && currentMedia ? true : false,
		isAddingDot,
		imgRef,
		currentMedia,
		dots,
		postId,
		showSearchModal,
		isHidePopovers,
		showEditModal,
		editingDot,
		handleCloseSearchModal,
		setIsAddingDot,
		handleOnSelectMedia,
		handleCaptureClickXY,
		handleOnRemoveDot,
		handleOnEditDot,
		onSearchSelect,
		handleCloseEditModal,
		handleSaveEditModal,
		handleCaptureDropEvent,
	};

	return (
		<EditorContext.Provider value={ editorContext }>
			{ children }
		</EditorContext.Provider>
	);
};

export { EditorContext, EditorProvider };
