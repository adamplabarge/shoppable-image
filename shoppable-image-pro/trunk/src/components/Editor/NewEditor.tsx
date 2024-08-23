const Editor = (props: EditorProps) => {
  const { attributes: { dots }, setAttributes, context: { postId } } = props;

  const imgRef = useRef(null);
  const { hasResolved, currentMedia, setCurrentMedia } = useContext(EditorContext);

  const { createNewDot, setDotAttribute, removeDot } = useDots(dots, setAttributes);
  const { getClickXY } = useImageCoordinates(imgRef);
  const { handleOnSelectMedia } = useMedia(setCurrentMedia, editPost, unlockPostSaving);
  const { isAddingDot, showSearch, toggleAddDot, closeSearch } = useEditorState();
  const { persistentStorage, cancelBuildDot } = usePersistentStorage(buildDot);

  const handleAddNewDot = (e) => {
      e.preventDefault();
      const [x, y] = getClickXY(e);
      setShowSearch(true);
      // rest of the logic...
  };

  // JSX structure remains the same.

  {/* Conditional rendering of the InspectorControls for the selected dot */}
  {selectedDot && (
    <DotInspectorControls
        dot={selectedDot}
        onChangeDot={(updatedDot) => {
            const updatedDots = dots.map(dot =>
                dot.id === selectedDot.id ? updatedDot : dot
            );
            setAttributes({ dots: updatedDots });
        }}
    />
)}
};
