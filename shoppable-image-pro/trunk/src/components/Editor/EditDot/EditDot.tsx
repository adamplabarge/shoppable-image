import { useState, useContext } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem } from '@wordpress/components';
import { View } from 'components/View';
import { Dots, Dot } from 'common/types';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';
import { EditDotForm } from './EditDotForm/EditDotForm';
import { EditorContext, EditorContextProps } from '../EditorContext';
import { useFetchProduct } from './hooks';

export const EditDot = () => {
	const {
		editingDot,
		closeEditModal,
		saveEditModal,
		currentMedia,
		selectedProduct,
	} = useContext( EditorContext as React.Context< EditorContextProps > );

	const [ updatedDot, setUpdatedDot ] = useState< Dot | null >(
		editingDot
			? {
					...editingDot,
					description:
						editingDot?.description ||
						selectedProduct?.excerpt?.raw ||
						'',
			  }
			: null
	);

	useFetchProduct( selectedProduct, editingDot, setUpdatedDot );

	const handleCancel = () => {
		closeEditModal();
		setUpdatedDot( null );
	};

	const handleOnDone = () => {
		if ( updatedDot ) {
			saveEditModal( updatedDot );
		} else {
			console.error(
				__( 'Error, no dot to update.', 'wpplugz-shoppable-image-pro' )
			);
		}
		closeEditModal();
	};

	return (
		<div
			style={ {
				display: 'flex',
				flexDirection: 'column',
				gap: '16px',
				justifyContent: 'space-between',
				minHeight: '100%',
			} }
		>
			<Flex direction="row" align="flex-start" gap="16px">
				<FlexItem
					className="myclass"
					style={ {
						flex: '1',
						border: '1px solid #ccc',
						marginTop: '48px',
					} }
				>
					<View
						dots={ [ updatedDot ] as Dots }
						postType={ WOO_COMMERCE_POST_TYPE }
						media={ currentMedia }
					/>
				</FlexItem>
				<FlexItem style={ { flex: '1' } }>
					{ updatedDot ? (
						<EditDotForm
							dot={ updatedDot }
							onDotChange={ setUpdatedDot }
						/>
					) : (
						<span>
							{ __(
								'Error, no dot to update.',
								'wpplugz-shoppable-image-pro'
							) }
						</span>
					) }
				</FlexItem>
			</Flex>
			<Flex
				style={ {
					marginTop: '16px',
					width: '100%',
					display: 'flex',
					justifyContent: 'end',
				} }
			>
				<FlexItem>
					<Button variant="primary" onClick={ handleOnDone }>
						{ __( 'Done', 'wpplugz-shoppable-image-pro' ) }
					</Button>
				</FlexItem>
				<FlexItem>
					<Button variant="secondary" onClick={ handleCancel }>
						{ __( 'Cancel', 'wpplugz-shoppable-image-pro' ) }
					</Button>
				</FlexItem>
			</Flex>
		</div>
	);
};
