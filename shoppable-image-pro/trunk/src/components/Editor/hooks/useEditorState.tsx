import { useState } from 'react';
import { Dot } from 'common/types';

export function useEditorState() {
	const [ isAddingDot, setAddingDot ] = useState( false );
	const [ isEditingDot, setEditingDot ] = useState( false );
	const [ showSearch, setShowSearch ] = useState( false );
	const [ editingDotId, setEditingDotId ] = useState< null | Dot[ 'id' ] >(
		null
	);

	const toggleAddDot = () => setAddingDot( ! isAddingDot );
	const toggleSearch = () => setShowSearch( ! showSearch );
	const toggleIsEditingDot = () => setEditingDot( ! isEditingDot );

	return {
		isAddingDot,
		isEditingDot,
		showSearch,
		editingDotId,
		toggleAddDot,
		toggleSearch,
		toggleIsEditingDot,
		setEditingDotId,
	};
}
