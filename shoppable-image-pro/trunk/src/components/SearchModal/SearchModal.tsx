/**
 * The Search Modal component.
 *
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
 */
import { memo } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Button, Modal, Flex, FlexItem } from '@wordpress/components';
import { Post } from 'common/types';
import { Search, SearchProps } from './Search';
import { SearchWithControls } from './SearchWithControls';

/**
 * The SearchModal component props.
 */
export type SearchModalProps = {
	onClose: ( arg0: boolean ) => void;
	onCancel: () => void;
	title: string;
} & SearchProps;

/**
 * The SearchModal component.
 */
export const SearchModal = memo( function SearchModal( {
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
	 */
	const handleCloseModal = () => {
		onClose( false );
	};

	/**
	 * Handle the select post from modal event.
	 *
	 * @param post The selected post.
	 */
	const handleOnSelect = ( post: Post ) => {
		handleCloseModal();
		onSelect( post );
	};

	return (
		<>
			<Modal title={ title } onRequestClose={ onCancel } isFullScreen>
				<SearchWithControls
					postType={ postType }
					placeholder={ placeholder }
					onSelect={ handleOnSelect }
					onClose={ onClose }
					onCancel={ onCancel }
					autoload={ autoload }
				/>
			</Modal>
		</>
	);
} );
