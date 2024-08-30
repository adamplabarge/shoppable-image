// hooks/useEditorActions.ts
import { useCallback } from 'react';
import { Dot, FeaturedMedia, Dots } from 'common/types';
import { useDots } from './useDots';
import { useImageCoordinates } from './useImageCoordinates';
import { useMedia } from './useMedia';
import { useEditorState } from './useEditorState';

export const useEditorActions = (
  dots: Dot[],
  setAttributes: ( attributes: Partial< { dots: Dots } > ) => void,
  imgRef: React.RefObject<HTMLImageElement>,
  setCurrentMedia: (media: FeaturedMedia | null) => void
) => {
  const { createNewDot, setDotAttribute, removeDot } = useDots(dots, setAttributes);
  const { captureClickXY, resetClickXY, clickXY } = useImageCoordinates(imgRef);
  const { handleOnSelectMedia } = useMedia(setCurrentMedia);
  const { toggleAddDot, toggleEditingDot, toggleSearch, isAddingDot, isEditingDot, editingDotId, isShowSearch } = useEditorState();
    

  const handleAddNewDot = useCallback(
    (e: React.MouseEvent<HTMLImageElement>) => {
      captureClickXY(e);
    },
    [captureClickXY]
  );

  const handleAddDot = useCallback(() => {
    toggleAddDot();
  }, []);

  const handleCancelAddDot = useCallback(() => {
    toggleAddDot();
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
      const dot = {
        x: clickXY[0],
        y: clickXY[1],
        product_id: id,
        id: dots.length + 1,
        dotColor: '',
        iconColor: '',
        dotShape: '',
        iconShape: '',
      };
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

  const getEditingDot = useCallback((id: Dot['id'] | null) => {
    if (!id) return null;
    return findDot(id);
  }, [findDot]);

  return {
    isAddingDot, isEditingDot, editingDotId, isShowSearch,
    toggleEditingDot,
    toggleSearch,
    handleAddDot,
    handleAddNewDot,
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
