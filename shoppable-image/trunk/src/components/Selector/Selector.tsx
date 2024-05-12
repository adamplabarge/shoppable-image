/**
 * The Selector component.
 * 
 * This is the component that is used in a regular post, page or custom post type.
 * Here is where the user can select a published Shoppable Image to display in the post.
 */
import { useState, useContext } from 'react';
import { SHOPPABLE_IMAGE_POST_TYPE } from 'common/constants';
import { __ } from '@wordpress/i18n';
import {
	Button,
	Placeholder,
	Spinner,
	Flex,
	FlexItem,
} from '@wordpress/components';
import SearchModal from '../SearchModal';
import { ShoppableImageContext } from './ShoppableImageProvider';
import { iShoppableImageProvider } from './ShoppableImageProvider/ShoppableImageProvider';
import View from '../View';

interface iSelectorProps {
	setAttributes: ( arg0: { shoppable_image_post_id: number } ) => void;
}

/**
 * The Selector component.
 */
const Selector = ( props: iSelectorProps ) => {

	// Get the setAttributes function from the props.
	const { setAttributes } = props;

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

	// Check if the current media is set.
	const hasCurrentMedia = Boolean( media );

	return (
		<Placeholder
			label={ __( 'Shoppable Image', 'wpplugz' ) }
			instructions={
				postNotFound
					? __(
							'Could not find previously selected Shoppable Image. Please choose a new Shoppable Image.',
							'shoppable-image'
					  )
					: ''
			}
		>
			<Flex>
				<FlexItem style={ { flex: 1 } }>
					<View ref={ null } media={ media } dots={ dots } />
				</FlexItem>
			</Flex>
			{ ! hasResolved ? (
				<Spinner
					onPointerEnterCapture={ undefined }
					onPointerLeaveCapture={ undefined }
				/>
			) : (
				<>
					<Flex>
						<FlexItem style={ { flex: 1, paddingTop: 8 } }>
							<Button
								variant={
									hasCurrentMedia ? 'secondary' : 'primary'
								}
								className=""
								onClick={ handleSelectShoppableImage }
							>
								{ hasCurrentMedia
									? __(
											'Replace Shoppable Image',
											'shoppable-image'
									  )
									: __(
											'Choose a Shoppable Image',
											'shoppable-image'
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
					title={ __( 'Select Shoppable Image', 'wpplugz' ) }
					placeholder={ __(
						'Search for a Shoppable Image',
						'shoppable-image'
					) }
					noResults={ __(
						'No Shoppable Images found.',
						'shoppable-image'
					) }
					noPublishedPosts={ __(
						'No published Shoppable Images.',
						'shoppable-image'
					) }
				/>
			) }
		</Placeholder>
	);
};

export default Selector;
