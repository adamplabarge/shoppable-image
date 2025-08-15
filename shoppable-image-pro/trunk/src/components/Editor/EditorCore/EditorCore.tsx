import { useContext } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Button, Flex, FlexItem, Notice } from '@wordpress/components';
import CopyToClipboard from 'components/CopyToClipboard';
import { EditorContext, EditorContextProps } from '../EditorContext';
import { EditorView } from '../EditorView';

export const EditorCore = () => {
	const { isAddingDot, postId, addingDot } = useContext(
		EditorContext as React.Context< EditorContextProps >
	);

	const handleAddDot = () => {
		addingDot( true );
	};

	const handleCancelAddDot = () => {
		addingDot( false );
	};

	return (
		<>
			<Flex
				justify="flex-start"
				align="center"
				style={ { height: 50, marginBottom: 10 } }
			>
				<FlexItem>
					<div style={ { paddingTop: 5 } }>
						<Button
							onClick={
								isAddingDot ? handleCancelAddDot : handleAddDot
							}
							variant={ isAddingDot ? 'secondary' : 'primary' }
						>
							{ isAddingDot
								? __(
										'Cancel Adding Dot',
										'wpplugz-shoppable-image-pro'
								  )
								: __(
										'Add Dot',
										'wpplugz-shoppable-image-pro'
								  ) }
						</Button>
					</div>
				</FlexItem>
				<FlexItem style={ { width: '80%' } }>
					<div>
						{ isAddingDot && (
							<>
								<Notice status="info" isDismissible={ false }>
									{ __(
										'Click on the image where the dot should be located.',
										'wpplugz-shoppable-image-pro'
									) }
								</Notice>
							</>
						) }
					</div>
				</FlexItem>
			</Flex>
			<Flex>
				<FlexItem style={ { flex: 1 } }>
					<EditorView />
				</FlexItem>
			</Flex>
			<Flex>
				<FlexItem>
					<div style={ { paddingTop: 10 } }></div>
				</FlexItem>
				<FlexItem>
					<span>
						{ __( 'Shortcode: ', 'wpplugz-shoppable-image-pro' ) }
					</span>
					<CopyToClipboard
						text={ `[wpplugz-shoppable-image-pro id="${ postId }"]` }
					/>
				</FlexItem>
			</Flex>
		</>
	);
};
