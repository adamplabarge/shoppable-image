import { useContext } from 'react';
import { __ } from '@wordpress/i18n';
import { BlockEditProps } from '@wordpress/blocks';
import { EditorContext, EditorContextProps } from '../EditorContext';
import { SearchWithControls } from 'components/SearchModal/SearchWithControls';

export type EditorProps = BlockEditProps< object >;

export const EditorSearch = () => {
	const { closeSearchModal, onSearchSelect } =
		useContext( EditorContext as React.Context<EditorContextProps> );

	return (
		<SearchWithControls
			onSelect={ onSearchSelect }
			onClose={ closeSearchModal }
			onCancel={ closeSearchModal }
			postType="product"
			placeholder={ __(
				'Start typing to search for WooCommerce Product',
				'wpplugz-shoppable-image-pro'
			) }
		/>
	);
};
