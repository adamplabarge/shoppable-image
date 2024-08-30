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
	const toggleIsEditingDot = (id?: Dot['id']) => {
		if (id) {
			setEditingDot( true );
			setEditingDotId( id );
		} else {
			setEditingDot( false );
			setEditingDotId( null );
		}
	}

	return {
		isAddingDot,
		isEditingDot,
		showSearch,
		editingDotId,
		toggleAddDot,
		toggleSearch,
		toggleIsEditingDot,
	};
}
