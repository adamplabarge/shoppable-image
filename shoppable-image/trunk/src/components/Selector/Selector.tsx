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

const SelectorModal = ( props ) => {
	const { setAttributes } = props;

	const { hasResolved, media, dots, postNotFound } =
		useContext< iShoppableImageProvider >( ShoppableImageContext );

	const [ showSearch, setShowSearch ] = useState( false );

	const handleSelectShoppableImage = () => {
		setShowSearch( true );
	};

	const handleOnSearchSelect = ( post ) => {
		setAttributes( { shoppable_image_post_id: post?.id } );
	};

	const handleOnModelClose = () => {
		setShowSearch( false );
	};

	const hasCurrentMedia = Boolean( media );

	return (
		<Placeholder
			label={ __( 'Shoppable Image', 'shoppable-image' ) }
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
				<Spinner />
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

			<SearchModal
				isOpen={ showSearch }
				onSelect={ handleOnSearchSelect }
				onClose={ handleOnModelClose }
				postType={ SHOPPABLE_IMAGE_POST_TYPE }
				title={ __( 'Select Shoppable Image', 'shoppable-image' ) }
				placeholder={ __(
					'Search for a Shoppable Image',
					'shoppable-image'
				) }
			/>
		</Placeholder>
	);
};

export default SelectorModal;
