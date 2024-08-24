import { useState } from 'react';

export function useEditorState() {
  const [isAddingDot, setAddingDot] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const toggleAddDot = () => setAddingDot(!isAddingDot);
  const closeSearch = () => setShowSearch(false);
  const openSearch = () => setShowSearch(true);

  return { isAddingDot, showSearch, toggleAddDot, closeSearch, openSearch };
}
