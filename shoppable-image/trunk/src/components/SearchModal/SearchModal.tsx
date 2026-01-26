/**
 * The Search Modal component.
 *
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
 */
import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Modal, Flex, FlexItem } from '@wordpress/components';
import { Post } from 'common/types';
import Search from './Search';

/**
 * The SearchModal component props.
 */
type SearchModalProps = {
	isOpen: boolean;
	onSelect: ( arg0: Post ) => void;
	onClose: ( arg0: boolean ) => void;
	onCancel: () => void;
	postType: string;
	title: string;
	placeholder: string;
	autoload?: boolean;
};

/**
 * The SearchModal component.
 */
const SearchModal: React.FC<SearchModalProps> = React.memo( function SearchModal( {
	isOpen,
	onSelect,
	onClose,
	onCancel,
	postType,
	title,
	placeholder,
	autoload,
}: SearchModalProps ) {
	/**
	 * Handle the close modal event.
	 *
	 * @returns void
	 */
	const handleCloseModal = () => {
		onClose( false );
	};

	/**
	 * Handle the select post from modal event.
	 *
	 * @param post The selected post.
	 * @returns void
	 */
	const handleOnSelect = ( post: Post ) => {
		handleCloseModal();
		onSelect( post );
	};

	return (
		<>
			{ isOpen && (
				<Modal title={ title } onRequestClose={ onCancel } isFullScreen>
					<Search
						postType={ postType }
						placeholder={ placeholder }
						handleOnSelect={ handleOnSelect }
						autoload={ autoload }
					/>

					<Flex style={ { flexDirection: 'column' } }>
						<FlexItem
							style={ {
								position: 'fixed',
								bottom: 0,
								right: 0,
								padding: '20px 40px',
								backgroundColor: '#ffffff',
								borderTop: '1px solid #dddddd',
								width: '100%',
								textAlign: 'right',
							} }
						>
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onCancel }
								>
									{ __(
										'Cancel',
										'wpplugz-shoppable-image'
									) }
								</Button>
							</FlexItem>
						</FlexItem>
					</Flex>
				</Modal>
			) }
		</>
	);
} );

export default SearchModal;
