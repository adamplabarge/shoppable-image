import { memo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Modal, Flex, FlexItem } from '@wordpress/components';
import { Dot } from 'common/types';

export type EditDotModalProps = {
	isOpen: boolean;
	onClose: () => void;
	onSave: (arg0: Dot) => void;
  dot: Dot;
};

export const EditDotModal = memo(
	( { isOpen, onClose, onSave, dot }: EditDotModalProps ) => {4
    const [updatedDot, setUpdatedDot] = useState<Dot | null>(dot);

    const handleCancel = () => {
      onClose();
      setUpdatedDot(null);
    }

    const handleOnSave = () => {
      onSave(updatedDot as Dot);
      setUpdatedDot(null);
      onClose();
    }

		return (
			<>
				{ isOpen && (
					<Modal
            style={{ zIndex: 2000000 }}
						title={ __(
							'Edit Dot',
							'wpplugz-shoppable-image-pro'
						) }
						onRequestClose={ onClose }
						isFullScreen
					>
						<Flex>
							<FlexItem>
								<Button variant="primary" onClick={handleOnSave}>
									{ __(
										'Save',
										'wpplugz-shoppable-image-pro'
									) }
								</Button>
							</FlexItem>
							<FlexItem>
								<Button variant="secondary" onClick={handleCancel}>
									{ __(
										'Cancel',
										'wpplugz-shoppable-image-pro'
									) }
								</Button>
							</FlexItem>
						</Flex>
					</Modal>
				) }
			</>
		);
	}
);
