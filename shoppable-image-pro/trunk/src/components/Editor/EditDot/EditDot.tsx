// EditDotModal.tsx
import { memo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Modal, Flex, FlexItem } from '@wordpress/components';
import { View, ViewProps } from 'components/View';
import { Dots, Dot } from 'common/types';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { EditDotForm } from './EditDotForm/EditDotForm';

export type EditDotProps = Omit< ViewProps, 'dots' > & {
	onClose: () => void;
	onSave: ( arg0: Dot ) => void;
	dot: Dot;
};

export const EditDot = memo(
	( { onClose, onSave, dot, media }: EditDotProps ) => {
		const [ updatedDot, setUpdatedDot ] = useState< Dot >( dot );

		const handleCancel = () => {
			onClose();
			setUpdatedDot( dot );
		};

		const handleOnSave = () => {
			onSave( updatedDot );
			onClose();
		};

		return (
			<Modal
				title={ __( 'Edit Dot', 'wpplugz-shoppable-image-pro' ) }
				onRequestClose={ handleCancel }
				isFullScreen
			>
				<Flex style={ { gap: '16px' } } direction="row">
					<FlexItem style={ { flex: '1' } }>
						<View
							dots={ [ updatedDot ] as Dots }
							postType={ WOO_COMMERCE_POST_TYPE }
							media={ media }
						/>
					</FlexItem>
					<FlexItem style={ { flex: '1' } }>
						<EditDotForm
							dot={ updatedDot }
							onDotChange={ setUpdatedDot }
						/>
					</FlexItem>
				</Flex>
				<Flex style={ { marginTop: '16px' } }>
					<FlexItem>
						<Button variant="primary" onClick={ handleOnSave }>
							{ __( 'Save', 'wpplugz-shoppable-image-pro' ) }
						</Button>
					</FlexItem>
					<FlexItem>
						<Button variant="secondary" onClick={ handleCancel }>
							{ __( 'Cancel', 'wpplugz-shoppable-image-pro' ) }
						</Button>
					</FlexItem>
				</Flex>
			</Modal>
		);
	}
);
