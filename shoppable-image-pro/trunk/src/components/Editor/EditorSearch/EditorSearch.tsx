import { useContext } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { BlockEditProps } from '@wordpress/blocks';
import { EditorContext, EditorContextProps } from '../EditorContext';
import { SearchWithControls } from 'components/SearchModal/SearchWithControls';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';

export type EditorProps = BlockEditProps< object >;

export const EditorSearch = () => {
	const { closeSearchModal, onSearchSelect } = useContext(
		EditorContext as React.Context< EditorContextProps >
	);

	return (
		<SearchWithControls
			onSelect={ onSearchSelect }
			onClose={ closeSearchModal }
			onCancel={ closeSearchModal }
			postType={ WOO_COMMERCE_POST_TYPE }
			placeholder={ __(
				'Start typing to search for WooCommerce Product',
				'wpplugz-shoppable-image-pro'
			) }
		/>
	);
};
