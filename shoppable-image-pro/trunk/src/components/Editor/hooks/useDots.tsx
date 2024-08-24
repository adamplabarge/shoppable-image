export function useDots(dots, setAttributes) {
  const createDotIndex = () => {
      if (!dots.length) return 1;
      return Math.max(...dots.map(({ id }) => id)) + 1;
  };

  const createNewDot = (x, y, productId) => {
      const id = createDotIndex();
      return { ...DOT, x, y, product_id: productId, id };
  };

  const setDotAttribute = (data, isRemove) => {
      if (Array.isArray(data)) {
          setAttributes({ dots: [...data] });
      } else {
          setAttributes({ dots: isRemove ? data : [...dots, data] });
      }
  };

  const removeDot = (removeId) => {
      setDotAttribute(dots.filter(({ id }) => id !== removeId));
  };

  return { createNewDot, setDotAttribute, removeDot };
}
