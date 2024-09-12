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
	SetCurrentMediaFn,
} from '../EditorMediaProvider';
import { Dots, Post, Dot } from 'common/types';
import { useImageCoordinates, useMedia, useDots } from '../hooks';
import { OnSearchSelectFn } from 'components/SearchModal/Search';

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
	handleOnSelectMedia: SetCurrentMediaFn;
	handleCaptureClickXY: ( e: MouseEvent< HTMLImageElement > ) => void;
	handleOnRemoveDot: ( dotId: number ) => void;
	handleOnEditDot: ( dotId: number ) => void;
	onSearchSelect: OnSearchSelectFn;
	handleCloseEditModal: () => void;
	handleCloseSearchModal: () => void;
	handleSaveEditModal: ( editedDot: Dot ) => void;
	handleCaptureDropEvent: ( e: PointerEvent, id: Dot[ 'id' ] ) => void;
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

	const handleCaptureDropEvent = ( e: any, id: Dot[ 'id' ] ) => {
		const dot = dots.find( ( dot ) => dot.id === id );
		if ( dot ) {
			const event = {
				...e.activatorEvent,
				pageX: e.activatorEvent.pageX + e.delta.x,
				pageY: e.activatorEvent.pageY + e.delta.y,
			};

			setIsDropEvent( true );
			setEditingDot( dot );
			captureClickXY( event );
		}
	};

	const handleCaptureClickXY = ( e: MouseEvent< HTMLImageElement > ) => {
		if ( ! isAddingDot ) {
			return;
		}
		captureClickXY( e );
	};

	const onSearchSelect = ( post: Post ) => {
		setSelectedProduct( post );
	};

	const handleOnRemoveDot = ( dotId: number ) => {
		const newDots = dots.filter( ( dot ) => dot.id !== dotId );
		setAttributeDots( newDots );
	};

	const handleOnEditDot = ( dotId: number ) => {
		const dot = dots.find( ( dot: Dot ) => dot.id === dotId );
		if ( dot ) {
			setEditingDot( dot );
			setIsHidePopovers( true );
			setShowEditModal( true );
		} else {
			// TODO: Handle error.
		}
	};

	const handleCloseEditModal = () => {
		setEditingDot( null );
		setIsHidePopovers( false );
		setShowEditModal( false );
	};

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

	const handleCloseSearchModal = () => {
		resetClickXY();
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
			resetClickXY();
			const newDot = createNewDot( clickXY, selectedProduct.id );
			// Can't set setAttributes here because it will cause infinite loop.
			setNewDot( newDot );
		}
	}, [ selectedProduct, isAddingDot, clickXY, dots ] );

	// When a new dot is set, update the dots attribute.
	useEffect( () => {
		if ( newDot ) {
			setAttributeDots( newDot );
			setNewDot( null );
		}
	}, [ newDot ] );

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
	}, [ isDropEvent, editingDot, clickXY ] );

	useEffect( () => {
		if ( updatedDots && updatedDots.length > 0 ) {
			setAttributeDots( updatedDots );
			setUpdatedDots( null );
		}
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
