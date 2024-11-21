import { useState, useContext } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { View } from 'components/View';
import { Dots, Dot } from 'common/types';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { EditDotForm } from './EditDotForm/EditDotForm';
import { EditorContext, EditorContextProps } from '../EditorContext';
import { useFetchProduct } from './hooks';

export const EditDot = () => {
    const { editingDot, closeEditModal, saveEditModal, currentMedia, selectedProduct } =
        useContext(EditorContext as React.Context<EditorContextProps>);

    const [updatedDot, setUpdatedDot] = useState<Dot | null>(editingDot ? {
        ...editingDot,
        description: editingDot?.description || selectedProduct?.excerpt?.raw || ''
    } : null);

	useFetchProduct(selectedProduct, editingDot, setUpdatedDot);

    const handleCancel = () => {
        closeEditModal();
        setUpdatedDot(null);
    };

    const handleOnSave = () => {
        if (updatedDot) {
            saveEditModal(updatedDot);
        } else {
            console.error(
                __('Error, no dot to update.', 'wpplugz-shoppable-image-pro')
            );
        }
        closeEditModal();
    };

    return (
        <>
            <Flex style={{ gap: '16px' }} direction="row">
                <FlexItem style={{ flex: '1' }}>
                    <View
                        dots={[updatedDot] as Dots}
                        postType={WOO_COMMERCE_POST_TYPE}
                        media={currentMedia}
                    />
                </FlexItem>
                <FlexItem style={{ flex: '1' }}>
                    {updatedDot ? (
                        <EditDotForm
                            dot={updatedDot}
                            onDotChange={setUpdatedDot}
                        />
                    ) : (
                        <span>{__('Error, no dot to update.', 'wpplugz-shoppable-image-pro')}</span>
                    )}
                </FlexItem>
            </Flex>
            <Flex style={{ marginTop: '16px' }}>
                <FlexItem>
                    <Button variant="primary" onClick={handleOnSave}>
                        {__('Save', 'wpplugz-shoppable-image-pro')}
                    </Button>
                </FlexItem>
                <FlexItem>
                    <Button variant="secondary" onClick={handleCancel}>
                        {__('Cancel', 'wpplugz-shoppable-image-pro')}
                    </Button>
                </FlexItem>
            </Flex>
        </>
    );
};
