/**
 * The Search Modal component.
 * 
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
 */
import React from 'react';
import { useState, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	Button,
	Modal,
	Flex,
	FlexItem,
} from '@wordpress/components';
import { iPost } from 'common/types';
import Search from './Search';

// The interface for the SearchModal component.
interface iSearchModal {
	isOpen: boolean;
	onSelect: ( arg0: iPost ) => void;
	onClose: ( arg0: boolean ) => void;
	onCancel: () => void;
	postType: string;
	title: string;
	placeholder: string;
	noResults: string;
	noPublishedPosts: string;
	disableAutoLoad?: boolean;
}

/**
 * The SearchModal component.
 */
const SearchModal = React.memo( function SearchModal( {
	isOpen,
	onSelect,
	onClose,
	onCancel,
	postType,
	title,
	placeholder,
	noResults,
	noPublishedPosts,
	disableAutoLoad = false,
}: iSearchModal ) {
	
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
	const handleOnSelect = ( post: iPost ) => {
		handleCloseModal();
		onSelect( post );
	};


	return (
		<>
			{ isOpen && (
				<Modal
					title={ title }
					onRequestClose={ onCancel }
					isFullScreen
				>
					<Search 
						postType={ postType }
						placeholder={ placeholder }
						handleOnSelect={ handleOnSelect }
					/>

					<Flex style={ { flexDirection: 'column' } }>
			
						<FlexItem
							style={ {
								position: 'fixed',
								bottom: 0,
								right: 0,
								padding: '20px 40px',
								backgroundColor: '#FFF',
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
									{ __( 'Cancel', 'wpplugz' ) }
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
