import { useContext } from 'react';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { View } from '../../View';
import { EditorContext, EditorContextProps } from '../EditorContext';

export const EditorView = () => {
  const {
		imgRef,
		currentMedia,
		dots,
		isHidePopovers,
		onViewClick,
		onRemoveDot,
		onEditDot,
	} = useContext( EditorContext as React.Context<EditorContextProps> );

	console.log('EditorView', dots);

	return (
		<View
			ref={ imgRef }
			onClick={ onViewClick }
			media={ currentMedia }
			dots={ dots }
			onRemove={ onRemoveDot }
			onEdit={ onEditDot }
			isHidePopovers={ isHidePopovers }
			postType={ WOO_COMMERCE_POST_TYPE }
			editable
			draggable
		/>
	);
};
