// hooks/useEditorVisibility.ts
import { useState, useCallback } from 'react';

export const useEditorVisibility = () => {
  const [isAddingDot, setIsAddingDot] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [isEditingDot, setIsEditingDot] = useState(false);
  const [editingDotId, setEditingDotId] = useState<null | string>(null);

  const toggleAddDot = useCallback(() => {
    setIsAddingDot((prev) => !prev);
  }, []);

  const toggleSearch = useCallback(() => {
    setShowSearch((prev) => !prev);
  }, []);

  const toggleIsEditingDot = useCallback((id: string | null = null) => {
    setIsEditingDot((prev) => !prev);
    setEditingDotId(id);
  }, []);

  return {
    isAddingDot,
    showSearch,
    isEditingDot,
    editingDotId,
    toggleAddDot,
    toggleSearch,
    toggleIsEditingDot,
  };
};
