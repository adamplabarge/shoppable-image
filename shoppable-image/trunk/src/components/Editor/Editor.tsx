/**
 * The Editor component.
 *
 * This is the main component for the Editor.
 * This is shown when editing a shoppable-image post.
 * The Editor component will allow the user to pick a media, add dots, and select products to add to the dots.
 */
import { useState, useRef, useContext, MouseEvent } from 'react';
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Button, Spinner, Flex, FlexItem, Notice } from '@wordpress/components';
import {
	ALLOWED_MEDIA_TYPES,
	DOT,
	WOO_COMMERCE_POST_TYPE,
} from 'common/constants';
import SearchModal from '../SearchModal';
import View from '../View';
import { EditorContext } from './EditorProvider';
import { Dot, Block, FeaturedMedia } from 'common/types';
import { useDispatch } from '@wordpress/data';
import { iEditorContentProvider } from './EditorProvider/EditorProvider';
import { ShoppableImage } from 'components/Icons';
import Placeholder from 'components/Placeholder';
import { BlockControls } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton } from '@wordpress/components';
import { image } from '@wordpress/icons';
import { CopyShortcodeToolbarButton } from 'components/CopyToClipboard/CopyShortcodeToolbarOption';

type TAddDotFnStep2 = ( arg0: Dot[ 'product_id' ] | null ) => void;
type TAddDotFnStep1 = (
	arg0: MouseEvent< HTMLImageElement >
) => TAddDotFnStep2;

interface iPersistentStorage {
	buildDotFn: TAddDotFnStep1 | TAddDotFnStep2 | void;
	updatingDot?: Partial< Dot > | null;
}

type EditorProps = Block & {
	attributes: {
		dots: Dot[];
	};
	setattributes: ( arg0: { dots: Dot[] } ) => void;
	context: {
		postId: number;
	};
};
/**
 * The Editor component.
 * @param props
 */
const Editor = ( props: EditorProps ) => {
	// Get the dispatch function from the editor store.
	const dispatch = useDispatch( 'core/editor' );

	// Destructure the dispatch functions.
	const { editPost, unlockPostSaving } = dispatch;

	// Destructure the props.
	const {
		attributes: { dots = [] },
		setAttributes,
		context: { postId },
	} = props;

	// Create a reference to the image element.
	const imgRef = useRef< HTMLImageElement >( null );

	// Get the editor context.
	const { hasResolved, currentMedia, setCurrentMedia } =
		useContext< iEditorContentProvider >( EditorContext );

	// Create a state to handle adding a dot.
	const [ isAddingDot, setAddingDot ] = useState( false );

	// Create a state to handle showing the search modal.
	const [ showSearch, setShowSearch ] = useState( false );

	/**
	 * A util to handle setting the dots attributes.
	 * Can either be a single dot or all dots.
	 * @param data
	 */
	const setDotAttribute = (
		data: Partial< Dot > | Partial< Dot[] >,
		isRemove?: boolean
	) => {
		if ( data instanceof Array ) {
			setAttributes( {
				dots: [ ...data ],
			} );
		} else if ( data instanceof Object ) {
			setAttributes( {
				dots: isRemove ? data : [ ...dots, data ],
			} );
		}
	};

	/**
	 * A util to create the new dot id. If dots has lenght,
	 * it only counts those with a product id.
	 */
	const createDotIndex = () => {
		if ( ! dots.length ) return 1;

		return Math.max( ...dots.map( ( { id } ) => id ) ) + 1;
	};

	/**
	 * A util to create a new dot object with id.
	 *
	 * @param x
	 * @param y
	 * @param product_id
	 */
	const createNewDot = (
		x: Dot[ 'x' ],
		y: Dot[ 'y' ],
		product_id: Dot[ 'product_id' ] // eslint-disable-line camelcase
	) => {
		const id = createDotIndex();

		const dot: Dot = {
			...DOT,
			x,
			y,
			product_id, // eslint-disable-line camelcase
			id,
		};

		return dot;
	};

	/**
	 * A util to get the click x y coordinates.
	 * @param e
	 */
	const getClickXY = ( e: MouseEvent< HTMLImageElement > ): number[] => {
		const { current } = imgRef;

		if ( current ) {
			const rect = current.getBoundingClientRect();

			const offset = {
				top: rect.top + window.scrollY,
				left: rect.left + window.scrollX,
			};

			const xOffset = e.pageX - offset.left;
			const yOffset = e.pageY - offset.top;
			const x = parseFloat( ( xOffset / rect.width ).toFixed( 2 ) );
			const y = parseFloat( ( yOffset / rect.height ).toFixed( 2 ) );

			return [ x, y ];
		}

		return [ 0, 0 ];
	};

	/**
	 *	The core logic flow of building a dot.
	 * @param e
	 */
	const buildDot: iPersistentStorage[ 'buildDotFn' ] =
		( e: MouseEvent< HTMLImageElement > ) =>
		// eslint-disable-next-line camelcase
		( product_id: Dot[ 'product_id' ] | null ) => {
			// eslint-disable-line camelcase
			const [ x, y ] = ! persistentStorage.current.updatingDot
				? getClickXY( e )
				: [
						persistentStorage.current.updatingDot.x || 0,
						persistentStorage.current.updatingDot.y || 0,
				  ];

			if ( persistentStorage.current.updatingDot ) {
				const nextDots = dots.map( ( dot: Dot ) => {
					if (
						dot.id === persistentStorage.current?.updatingDot?.id
					) {
						return {
							...dot,
							product_id,
						};
					}
					return dot;
				} );

				persistentStorage.current.updatingDot = null;

				setDotAttribute( nextDots );

				// eslint-disable-next-line camelcase
			} else if ( product_id ) {
				// eslint-disable-line camelcase
				const dot = createNewDot( x, y, product_id ); // eslint-disable-line camelcase
				setDotAttribute( dot );
				setAddingDot( false );
			}
		};

	/**
	 * The the event handler for adding a new dot.
	 * @param e
	 */
	const handleAddNewDot = ( e: MouseEvent< HTMLImageElement > ) => {
		console.log( 'Adding new dot' );
		e.preventDefault();
		e.stopPropagation();

		if ( ! isAddingDot ) return;

		const next = nextBuildStep() as TAddDotFnStep1;
		persistentStorage.current.buildDotFn = next( e );

		setShowSearch( true );
	};

	/**
	 * A util to get the next build step.
	 */
	const nextBuildStep = () =>
		persistentStorage.current.buildDotFn || buildDot;

	/**
	 * A util to remove any dots without a product.
	 */
	const cleanUpDots = () => {
		const nextDots = dots.filter( ( dot ) => dot?.product_id ); // eslint-disable-line camelcase

		setAttributes( {
			dots: nextDots,
		} );
	};

	/**
	 * A persistent storage for the build dot function.
	 */
	const persistentStorage = useRef< iPersistentStorage >( {
		buildDotFn: buildDot,
	} );

	/**
	 * A util to cancel the build dot function.
	 */
	const cancelBuildDot = () => {
		persistentStorage.current.buildDotFn = buildDot;
		setAddingDot( false );
	};

	/**
	 * Event handler for the media select from the WordPress add media modal.
	 * @param media
	 */
	const handleOnSelectMedia = ( media: FeaturedMedia ) => {
		const { id } = media;

		setCurrentMedia( media );

		editPost( { featured_media: id } );
		unlockPostSaving();
	};

	/**
	 * Event handler for selecting a search result. In this case, a WooCommerce product.
	 * ReplacingId is used to know if a dot exist and the product is being replaced.
	 * @param root0
	 * @param root0.id
	 */
	const handleOnSearchSelect = ( { id }: FeaturedMedia ) => {
		const next = nextBuildStep() as TAddDotFnStep2;
		persistentStorage.current.buildDotFn = next( id );
	};

	/**
	 * Event handler for closing the search modal.
	 */
	const handleOnSearchClose = () => {
		setShowSearch( false );
	};

	/**
	 * Event handler which sets the Editor component into adding dot mode.
	 */
	const handleAddDot = () => {
		console.log( 'Adding dot' );
		const nextState = ! isAddingDot;
		setAddingDot( nextState );

		if ( nextState === false ) cancelBuildDot();
	};

	/**
	 * Event to handle cancel add dot mode.
	 */
	const handleCancelAddDot = () => {
		setShowSearch( false );
		cleanUpDots();
		setAddingDot( ! isAddingDot );
	};

	/**
	 * Event handler to remove a dot from dots.
	 * @param removeId
	 */
	const handleOnRemove = ( removeId: number ) => {
		const nextDots = dots.filter( ( { id } ) => id !== removeId );

		setDotAttribute( nextDots );
	};

	/**
	 * Event handler to change the product associated with a dot.
	 * @param dot
	 */
	const handleOnChange = ( dot: Dot ) => {
		persistentStorage.current.updatingDot = dot;

		const next = nextBuildStep() as TAddDotFnStep2;
		persistentStorage.current.buildDotFn = next( null );

		setShowSearch( true );
	};

	// Get the block props from WrordPress.
	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	const showLoader = ! hasResolved && ! currentMedia;
	const showMediaUpload = ! currentMedia && hasResolved;
	const showCurrentMedia = currentMedia && hasResolved;

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					{ currentMedia && (
						<MediaUploadCheck>
							<MediaUpload
								title={ __('Replace image', 'wpplugz-shoppable-image') }
								value={ currentMedia?.id }
								onSelect={ handleOnSelectMedia }
								allowedTypes={ ['image'] }
								render={ ({ open }) => (
									<ToolbarButton
										icon={ image }
										label={ __('Replace image', 'wpplugz-shoppable-image') }
										onClick={ open }
									/>
								)}
							/>
						</MediaUploadCheck>
					) }

					<CopyShortcodeToolbarButton postId={ postId } />
				</ToolbarGroup>
			</BlockControls>
		
			<Placeholder
				{ ...blockProps }
				label={ __(
					'Shoppable Image - Editor',
					'wpplugz-shoppable-image'
				) }
				icon={ <ShoppableImage style={ { width: 20, height: 20 } } /> }
			>
				<>{ showLoader && <Spinner /> }</>

				<>
					{ showMediaUpload && (
						<Flex>
							<FlexItem>
								<MediaUploadCheck>
									<MediaUpload
										onSelect={ handleOnSelectMedia }
										allowedTypes={ ALLOWED_MEDIA_TYPES }
										render={ ( { open } ) => (
											<Button
												variant="primary"
												onClick={ open }
											>
												{ __(
													'Choose an image',
													'wpplugz-shoppable-image'
												) }
											</Button>
										) }
									/>
								</MediaUploadCheck>
							</FlexItem>
						</Flex>
					) }
				</>
				<>
					{ showCurrentMedia && (
						<>
							<Flex
								justify="flex-start"
								align="center"
								style={ { height: 50, marginBottom: 10 } }
							>
								<FlexItem style={{ width: '160px' }}>
									<div style={ { paddingTop: 5 } }>
										<Button
											onClick={
												isAddingDot
													? handleCancelAddDot
													: handleAddDot
											}
											variant={
												isAddingDot
													? 'secondary'
													: 'primary'
											}
										>
											{ isAddingDot
												? __(
														'Cancel Adding Dot',
														'wpplugz-shoppable-image'
													)
												: __(
														'Add Dot',
														'wpplugz-shoppable-image'
													) }
										</Button>
									</div>
								</FlexItem>
								<FlexItem style={ { width: '370px' } }>
									<div>
										{ isAddingDot && (
											<>
												<Notice
													status="info"
													isDismissible={ false }
												>
													{ __(
														'Click on the image where the dot should be located.',
														'wpplugz-shoppable-image'
													) }
												</Notice>
											</>
										) }
									</div>
								</FlexItem>
								<FlexItem style={ { width: '220px' } }>
									<div>
										<p style={ { marginBottom: '4px'} }>{__( 'Want to be able to customize dots?', 'wpplugz-shoppable-image' )}</p>
										<a
											href="https://www.shoppableimageswc.com/"
											target="_blank"
											rel="noopener noreferrer"
											className="shoppable-image-plugin__support-link"
										>
											{ __( 'Check out Shoppable Images Pro.', 'wpplugz-shoppable-image' ) }
										</a>
									</div>
								</FlexItem>
							</Flex>
							<Flex>
								<FlexItem style={ { flex: 1 } }>
									<View
										ref={ imgRef }
										onClick={ handleAddNewDot }
										media={ currentMedia }
										dots={ dots }
										onRemove={ handleOnRemove }
										onChange={ handleOnChange }
										hidePopovers={ showSearch }
										postType={ WOO_COMMERCE_POST_TYPE }
										editable
									/>
								</FlexItem>
							</Flex>
						</>
					) }
				</>
				{ showSearch && (
					<SearchModal
						isOpen={ showSearch }
						onSelect={ handleOnSearchSelect }
						onClose={ handleOnSearchClose }
						onCancel={ handleCancelAddDot }
						postType={ WOO_COMMERCE_POST_TYPE }
						title={ __( 'Select Product', 'wpplugz-shoppable-image' ) }
						placeholder={ __(
							'Start typeing to search for WooCommerce Product',
							'wpplugz-shoppable-image'
						) }
					/>
				) }
			</Placeholder>
		</>
	);
};

export default Editor;
