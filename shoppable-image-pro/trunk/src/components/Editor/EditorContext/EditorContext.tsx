import React, { createContext, ReactNode, useContext } from 'react';
import { EditorMediaContext, EditorMediaProviderProps } from '../EditorMediaProvider';

export type EditorContextProps = {
  showMediaUpload: boolean;
  isLoading: boolean;
}

const EditorContext = createContext< EditorContextProps >({
  showMediaUpload: true,
  isLoading: true,
});

export type EditorProviderProps = {
  children: ReactNode;
}

const EditorProvider: React.FC<EditorProviderProps> = ({ children }) => {

  const { hasResolved, currentMedia } =
		useContext< EditorMediaProviderProps >( EditorMediaContext );

  const context = {
    showMediaUpload: hasResolved && !currentMedia ? true : false,
    isLoading: !hasResolved,
  };

  return (
    <EditorContext.Provider value={context}>
      {children}
    </EditorContext.Provider>
  );
};

export { EditorContext, EditorProvider };