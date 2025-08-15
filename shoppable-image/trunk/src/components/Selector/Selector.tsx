/**
 * The Selector component.
 *
 * This is the component that is used in a regular post, page or custom post type.
 * Here is where the user can select a published Shoppable Image to display in the post.
 */
import { useState, useContext } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import {
	SHOPPABLE_IMAGE_POST_TYPE,
	WOO_COMMERCE_POST_TYPE,
} from 'common/constants';
import { __ } from '@wordpress/i18n';
import { Spinner, Flex, FlexItem, Button } from '@wordpress/components';
import SearchModal from '../SearchModal';
import { ShoppableImageContext } from './ShoppableImageProvider';
import { iShoppableImageProvider } from './ShoppableImageProvider/ShoppableImageProvider';
import View from '../View';
import { ShoppableImage } from '../Icons';
import Placeholder from 'components/Placeholder';
import { SelectorBlockControls } from 'components/BlockControls/SelectorBlockControls';

export type SelectorProps = {
	attributes: { shoppable_image_post_id: number; alignment: string };
	setAttributes: (
		attrs: Partial< {
			shoppable_image_post_id: unknown;
			alignment: unknown;
		} >
	) => void;
};

/**
 * The Selector component.
 */
const Selector = ( { setAttributes, attributes }: SelectorProps ) => {
	// Get the Shoppable Image context.
	const { hasResolved, media, dots, postNotFound } =
		useContext< iShoppableImageProvider >( ShoppableImageContext );

	// The search state.
	const [ showSearch, setShowSearch ] = useState( false );

	/**
	 * Handle the select Shoppable Image button click.
	 */
	const handleSelectShoppableImage = () => {
		setShowSearch( true );
	};

	/**
	 * Handle the search select event.
	 */
	const handleOnSearchSelect = ( post: { id: number } ) => {
		setAttributes( { shoppable_image_post_id: post?.id } );
	};

	/**
	 * Handle the model close event.
	 */
	const handleOnModelClose = () => {
		setShowSearch( false );
	};

	/**
	 * Handle the alignment change.
	 */
	const onChangeAlignment = ( newAlignment: string ) => {
		setAttributes( {
			alignment: newAlignment === undefined ? 'none' : newAlignment,
		} );
	};

	const onGoToShoppableImage = () => {
		if ( ! attributes.shoppable_image_post_id ) {
			return;
		}

		const url = `/wp-admin/post.php?post=${ attributes.shoppable_image_post_id }&action=edit`;
		window.open( url, '_blank' );
	};

	// Check if the current media is set.
	const hasCurrentMedia = Boolean( media );

	// Get the block props from WrordPress.
	const blockProps = useBlockProps( {
		className:
			'components-placeholder block-editor-block-list__block wp-block wp-block-wpplugz-editor-block is-large',
	} );

	return (
		<>
			<SelectorBlockControls
				media={ media }
				onChangeAlignment={ onChangeAlignment }
				onSelectShoppableImage={ handleSelectShoppableImage }
				onGoToShoppableImage={ onGoToShoppableImage }
				attributes={ attributes }
			/>

			<Placeholder
				{ ...blockProps }
				label={ __( 'Shoppable Image', 'wpplugz-shoppable-image' ) }
				icon={ <ShoppableImage style={ { width: 20, height: 20 } } /> }
				instructions={
					postNotFound
						? __(
								'Could not find previously selected Shoppable Image. Please choose a new Shoppable Image.',
								'wpplugz-shoppable-image'
						  )
						: ''
				}
			>
				<Flex>
					<FlexItem style={ { flex: 1 } }>
						<View
							ref={ null }
							media={ media }
							dots={ dots }
							postType={ WOO_COMMERCE_POST_TYPE }
						/>
					</FlexItem>
				</Flex>

				{ ! hasResolved ? (
					<Spinner />
				) : (
					<>
						<Flex>
							<FlexItem style={ { flex: 1, paddingTop: 8 } }>
								<Button
									variant={
										hasCurrentMedia
											? 'secondary'
											: 'primary'
									}
									className=""
									onClick={ handleSelectShoppableImage }
								>
									{ hasCurrentMedia
										? __(
												'Replace Shoppable Image',
												'wpplugz-shoppable-image'
										  )
										: __(
												'Choose a Shoppable Image',
												'wpplugz-shoppable-image'
										  ) }
								</Button>
							</FlexItem>
						</Flex>
					</>
				) }

				{ showSearch && (
					<SearchModal
						isOpen={ showSearch }
						onSelect={ handleOnSearchSelect }
						onClose={ handleOnModelClose }
						onCancel={ handleOnModelClose }
						postType={ SHOPPABLE_IMAGE_POST_TYPE }
						title={ __(
							'Select Shoppable Image',
							'wpplugz-shoppable-image'
						) }
						placeholder={ __(
							'Search for a Shoppable Image',
							'wpplugz-shoppable-image'
						) }
						autoload
					/>
				) }
			</Placeholder>
		</>
	);
};

export default Selector;
