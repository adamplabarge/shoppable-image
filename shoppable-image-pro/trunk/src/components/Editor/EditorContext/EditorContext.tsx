import {
	createContext,
	useContext,
	useState,
	useRef,
	LegacyRef,
	MouseEvent,
  useEffect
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
  showSearchModal: boolean;
  setShowSearchModal: React.Dispatch< React.SetStateAction< boolean > >;
	setIsAddingDot: React.Dispatch< React.SetStateAction< boolean > >;
	handleOnSelectMedia: SetCurrentMediaFn;
	handleCaptureClickXY: ( e: MouseEvent< HTMLImageElement > ) => void;
	handleOnRemoveDot: ( dotId: number ) => void;
	handleOnEditDot: ( dotId: number ) => void;
  onSearchSelect: OnSearchSelectFn;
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
	const [ selectedProduct, setSelectedProduct ] = useState<Post | null>( null );
	
	// Hooks.
	const { createNewDot, setAttributeDots } = useDots( dots, setAttributes );
	const { handleOnSelectMedia } = useMedia( setCurrentMedia );
	const { captureClickXY, clickXY, resetClickXY } =
		useImageCoordinates( imgRef );

	const handleCaptureClickXY = ( e: MouseEvent< HTMLImageElement > ) => {
		if ( ! isAddingDot ) return;
		captureClickXY( e );
	};

  const onSearchSelect = (post: Post) => {
    setSelectedProduct(post);
  };

	const handleOnRemoveDot = ( dotId: number ) => {};

	const handleOnEditDot = ( dotId: number ) => {};

  // Show search modal when adding dot, clickXY is set and search modal is not shown.
  useEffect( () => {
    const [x, y] = clickXY || [0, 0];
    const shouldShowSearchModal = isAddingDot && x && y && ! showSearchModal;
    if ( shouldShowSearchModal ) {
      setShowSearchModal( true );
    }
  }, [ isAddingDot, clickXY, showSearchModal] );

  // Create the dot when selected product is set new dot.
  useEffect( () => {
    if ( isAddingDot && selectedProduct ) {
      setShowSearchModal( false );
			setIsAddingDot( false );
			setSelectedProduct( null );
			resetClickXY();
      const newDot = createNewDot(clickXY, selectedProduct.id);
			// Can't set setAttributes here because it will cause infinite loop.
      setNewDot(newDot);
    }
  }, [ selectedProduct, isAddingDot, clickXY, dots ] );

	// When a new dot is set, update the dots attribute.
	useEffect( () => {
		if ( newDot ) {
			setAttributeDots( newDot );
			setNewDot( null );
		}
	}, [ newDot ] );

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
    setShowSearchModal,
		setIsAddingDot,
		handleOnSelectMedia,
		handleCaptureClickXY,
		handleOnRemoveDot,
		handleOnEditDot,
    onSearchSelect,
	};

	return (
		<EditorContext.Provider value={ editorContext }>
			{ children }
		</EditorContext.Provider>
	);
};

export { EditorContext, EditorProvider };
