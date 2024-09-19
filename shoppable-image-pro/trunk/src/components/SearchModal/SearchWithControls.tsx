/**
 * The Search Modal component.
 *
 * This component is used to display a modal with a search input and a list of cards.
 * The user will use ths component to select something to add to something else.
 */
import { memo } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { Post } from 'common/types';
import { Search, SearchProps } from './Search';

/**
 * The SearchModal component props.
 */
export type SearchModalProps = {
	onClose: ( arg0: boolean ) => void;
	onCancel: () => void;
} & SearchProps;

/**
 * The SearchModal component.
 */
export const SearchWithControls = memo( function SearchModal( {
	onSelect,
	onClose,
	onCancel,
	postType,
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
				<Search
					postType={ postType }
					placeholder={ placeholder }
					onSelect={ handleOnSelect }
					autoload={ autoload }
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
							<Button variant="secondary" onClick={ onCancel }>
								{ __(
									'Cancel',
									'wpplugz-shoppable-image-pro'
								) }
							</Button>
						</FlexItem>
					</FlexItem>
				</Flex>
		</>
	);
} );
