/**
 * The Card component.
 * 
 * This component is used to display a card with a media and title.
 * The card can be editable, and show controls to remove or change the media.
 */
import { __ } from '@wordpress/i18n';
import {
	Card as CardBase,
	CardBody,
	CardMedia,
	Button,
	Flex,
	FlexItem,
} from '@wordpress/components';
import Media from 'components/Card/Media';
import { iPostTypeMedia } from 'common/types';

interface iCardProps {
	mediaId: iPostTypeMedia[ 'id' ] | null;
	title: string | undefined;
	onRemove?: () => void;
	onChange?: () => void;
	onSelect?: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
}

/**
 * The Card component.
 */
const Card = ( {
	mediaId = 0,
	title = '',
	onRemove,
	onChange,
	onSelect,
	editable = false,
	showNoProductDataMessage = false,
}: iCardProps ) => {

	// Show the edit controls if the card is editable and the onRemove and onChange functions are defined.
	const showEditControls =
		editable &&
		onRemove instanceof Function &&
		onChange instanceof Function;

	// Show the select controls if the card is editable and the onSelect function is defined.
	const showSelectControls = editable && onSelect instanceof Function;

	return (
		<CardBase style={ { width: 180, height: 300 } }>
			<CardMedia
				style={ {
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					paddingTop: 16,
				} }
			>
				<Media id={ mediaId } />
			</CardMedia>
			<CardBody
				style={ {
					marginBottom: 16,
					display: 'flex',
					flexDirection: 'column',
					height: 130,
					justifyContent: 'space-between',
					padding: 19,
				} }
			>
				<Flex>
					<FlexItem style={ { width: '100%', textAlign: 'center' } }>
						<p style={ { margin: 0 } }>{ title }</p>
						{
							showNoProductDataMessage && (
								<p>
									{ __(
										'Product data not available in Edit mode.',
										'shoppable-image'
									) }
								</p>
							)
						}
					</FlexItem>
				</Flex>
				{ showSelectControls && (
					<>
						<Flex justify="center">
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onSelect }
								>
									{ __( `Select`, 'shoppable-image' ) }
								</Button>
							</FlexItem>
						</Flex>
					</>
				) }
				{ showEditControls && (
					<>
						<Flex justify="center">
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onRemove }
								>
									{ __( 'Remove', 'shoppable-image' ) }
								</Button>
							</FlexItem>
							<span style={ { width: 8 } } />
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onChange }
								>
									{ __( 'Change', 'shoppable-image' ) }
								</Button>
							</FlexItem>
						</Flex>
					</>
				) }
			</CardBody>
		</CardBase>
	);
};

export default Card;
