import React, { createContext, ReactNode, useContext, useState, useRef, LegacyRef, MouseEvent } from 'react';
import { EditorMediaContext, EditorMediaProviderProps, SetCurrentMediaFn } from '../EditorMediaProvider';
import { useMedia } from '../hooks/useMedia';
import { Dots, Post } from 'common/types';


export type EditorContextProps = {
  showMediaUpload: boolean;
  isLoading: boolean;
  hasCurrentMedia: boolean;
  isAddingDot: boolean;
  imgRef: LegacyRef<HTMLImageElement>;
  currentMedia: EditorMediaProviderProps['currentMedia'];
  dots: Dots;
  postId: Post['id'];
  setIsAddingDot: React.Dispatch< React.SetStateAction< boolean > >;
  handleOnSelectMedia: SetCurrentMediaFn;
  handleAddNewDot: (e: MouseEvent<HTMLImageElement>) => void;
  handleOnRemoveDot: (dotId: number) => void;
  handleOnEditDot: (dotId: number) => void;
}

const EditorContext = createContext< EditorContextProps >({} as EditorContextProps);

export type EditorProviderProps = {
  children: ReactNode;
  attributes: {
		dots: Dots;
	};
	setAttributes: ( arg0: { dots: Dots } ) => void;
	context: {
		postId: number;
	};
}

const EditorProvider: React.FC<EditorProviderProps> = ({ children, attributes, setAttributes, context }) => {

  const { dots } = attributes;
  const { postId } = context;

  const imgRef = useRef<HTMLImageElement>( null );
  
  const { hasResolved, currentMedia, setCurrentMedia } =
    useContext< EditorMediaProviderProps >( EditorMediaContext );

  const [ isAddingDot, setIsAddingDot ] = useState( false );

  const { handleOnSelectMedia } = useMedia( setCurrentMedia );

  const handleAddNewDot = (e: MouseEvent<HTMLImageElement>) => {
  }

  const handleOnRemoveDot = (dotId: number) => {
  }

  const handleOnEditDot = (dotId: number) => {
  }

  const editorContext = {
    showMediaUpload: hasResolved && !currentMedia ? true : false,
    isLoading: !hasResolved,
    hasCurrentMedia: hasResolved && currentMedia ? true : false,
    isAddingDot,
    imgRef,
    currentMedia,
    dots,
    postId,
    setIsAddingDot,
    handleOnSelectMedia,
    handleAddNewDot,
    handleOnRemoveDot,
    handleOnEditDot
  };

  return (
    <EditorContext.Provider value={editorContext}>
      {children}
    </EditorContext.Provider>
  );
};

export { EditorContext, EditorProvider };