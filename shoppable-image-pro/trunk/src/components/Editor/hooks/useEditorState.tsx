// hooks/useEditorVisibility.ts
import { useState, useCallback } from 'react';
import { Dot } from 'common/types';

export const useEditorState = () => {
  const [isAddingDot, setIsAddingDot] = useState(false);
  const [isShowSearch, setIsShowSearch] = useState(false);
  const [isEditingDot, setIsEditingDot] = useState(false);
  const [editingDotId, setEditingDotId] = useState<null | Dot['id']>(null);

  const toggleAddDot = useCallback(() => {
    setIsAddingDot((prev) => !prev);
  }, []);

  const toggleSearch = useCallback(() => {
    setIsShowSearch((prev) => !prev);
  }, []);

  const toggleEditingDot = useCallback((id?: Dot['id']) => {
    if (id) {
			setIsEditingDot( true );
			setEditingDotId( id );
		} else {
			setIsEditingDot( false );
			setEditingDotId( null );
		}
  }, []);

  return {
    isAddingDot,
    isShowSearch,
    isEditingDot,
    editingDotId,
    toggleAddDot,
    toggleSearch,
    toggleEditingDot,
  };
};
