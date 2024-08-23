function useEditorState() {
  const [isAddingDot, setAddingDot] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const toggleAddDot = () => setAddingDot(!isAddingDot);
  const closeSearch = () => setShowSearch(false);

  return { isAddingDot, showSearch, toggleAddDot, closeSearch };
}
