function usePersistentStorage(buildDotFn) {
  const persistentStorage = useRef({ buildDotFn });

  const cancelBuildDot = () => {
      persistentStorage.current.buildDotFn = buildDotFn;
  };

  return { persistentStorage, cancelBuildDot };
}
