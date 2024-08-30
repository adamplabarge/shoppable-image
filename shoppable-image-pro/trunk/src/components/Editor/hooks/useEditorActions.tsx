// hooks/useEditorActions.ts
import { useCallback } from 'react';
import { Dot, FeaturedMedia } from 'common/types';
import { useDots } from './useDots';
import { useImageCoordinates } from './useImageCoordinates';
import { useMedia } from './useMedia';

export const useEditorActions = (
  dots: Dot[],
  setAttributes: (arg0: { dots: Dot[] }) => void,
  imgRef: React.RefObject<HTMLImageElement>,
  setCurrentMedia: (media: FeaturedMedia | null) => void
) => {
  const { createNewDot, setDotAttribute, removeDot } = useDots(dots, setAttributes);
  const { captureClickXY, resetClickXY, clickXY } = useImageCoordinates(imgRef);
  const { handleOnSelectMedia } = useMedia(setCurrentMedia);

  const handleAddNewDot = useCallback(
    (e: React.MouseEvent<HTMLImageElement>) => {
      captureClickXY(e);
    },
    [captureClickXY]
  );

  const handleAddDot = useCallback(() => {
    // Logic for adding a dot
  }, []);

  const handleCancelAddDot = useCallback(() => {
    resetClickXY();
  }, [resetClickXY]);

  const handleEditingDot = useCallback(
    (editedDot: Dot) => {
      const updatedDots = dots.map((dot) => (dot.id === editedDot.id ? editedDot : dot));
      setDotAttribute(updatedDots);
    },
    [dots, setDotAttribute]
  );

  const handleCreateNewDot = useCallback(
    (id: Dot['id']) => {
      const dot = createNewDot(clickXY, id);
      setDotAttribute([...dots, dot]);
      resetClickXY();
    },
    [clickXY, createNewDot, dots, setDotAttribute, resetClickXY]
  );

  const handleOnSearchSelect = useCallback(
    ({ id }: FeaturedMedia) => {
      handleCreateNewDot(id);
    },
    [handleCreateNewDot]
  );

  const handleOnSearchClose = useCallback(() => {
    resetClickXY();
  }, [resetClickXY]);

  const handleOnRemove = useCallback(
    (id: Dot['id']) => {
      removeDot(id);
    },
    [removeDot]
  );

  const handleOnEdit = useCallback(
    (id: Dot['id']) => {
      // Logic for toggling editing state
    },
    []
  );

  const findDot = useCallback(
    (id: Dot['id']) => {
      return dots.find((dot) => dot.id === id);
    },
    [dots]
  );

  const getEditingDot = useCallback(() => {
    // Logic to get currently editing dot
  }, [findDot]);

  return {
    handleAddNewDot,
    handleAddDot,
    handleCancelAddDot,
    handleEditingDot,
    handleCreateNewDot,
    handleOnSearchSelect,
    handleOnSearchClose,
    handleOnRemove,
    handleOnEdit,
    getEditingDot,
    handleOnSelectMedia,
  };
};
