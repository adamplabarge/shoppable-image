import { useState } from 'react';
import { ClickXY } from 'common/types';

export function useImageCoordinates(imgRef: React.RefObject<HTMLImageElement>) {
  const [clickXY, setClickXY] = useState<ClickXY>([0, 0]);

  const captureClickXY = (e: React.MouseEvent<HTMLImageElement>) => {
      const { current } = imgRef;
      
      if (current) {
        const rect = current.getBoundingClientRect();
        const offsetX = e.pageX - rect.left;
        const offsetY = e.pageY - rect.top;
        setClickXY([offsetX / rect.width, offsetY / rect.height]);
      } else {
        resetClickXY();
      }
  };

  const resetClickXY = () => {
    setClickXY([0, 0]);
  };

  return { captureClickXY, clickXY, resetClickXY };
}
