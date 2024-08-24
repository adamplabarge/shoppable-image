export function useImageCoordinates(imgRef) {
  const getClickXY = (e) => {
      const { current } = imgRef;
      if (!current) return [0, 0];

      const rect = current.getBoundingClientRect();
      const offsetX = e.pageX - rect.left;
      const offsetY = e.pageY - rect.top;
      return [offsetX / rect.width, offsetY / rect.height];
  };

  return { getClickXY };
}
