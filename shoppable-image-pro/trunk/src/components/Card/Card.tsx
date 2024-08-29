/**
 * The Card component.
 *
 * This component is used to display a card with a media and title.
 * The card can be editable, and show controls to remove or change the media.
 */
import { __ } from '@wordpress/i18n';
import {
	CardBody,
	CardMedia,
	Button,
	Flex,
	FlexItem,
} from '@wordpress/components';
import Media from 'components/Card/Media';
import { PostTypeMedia } from 'common/types';

type CardProps = {
	mediaId: PostTypeMedia[ 'id' ];
	title: string | null;
	onRemove?: () => void;
	onChange?: () => void;
	onSelect?: () => void;
	editable: boolean;
	showNoProductDataMessage?: boolean;
};

/**
 * The Card component.
 * @param root0
 * @param root0.mediaId
 * @param root0.title
 * @param root0.onRemove
 * @param root0.onChange
 * @param root0.onSelect
 * @param root0.editable
 * @param root0.showNoProductDataMessage
 */
const Card = ( {
	mediaId = 0,
	title = '',
	onRemove,
	onChange,
	onSelect,
	editable = false,
	showNoProductDataMessage = false,
}: CardProps ) => {
	// Show the edit controls if the card is editable and the onRemove and onChange functions are defined.
	const showEditControls =
		editable &&
		onRemove instanceof Function &&
		onChange instanceof Function;

	// Show the select controls if the card is editable and the onSelect function is defined.
	const showSelectControls = editable && onSelect instanceof Function;

	return (
		<div
			style={ {
				width: 180,
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'flex-start',
				backgroundColor: 'rgb(255, 255, 255)',
				color: 'rgb(30, 30, 30)',
				position: 'relative',
				boxShadow: 'rgba(0, 0, 0, 0.1) 0px 0px 0px 1px',
				outline: 'none',
				borderRadius: 'calc(1px)',
			} }
		>
			<CardMedia
				style={ {
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					paddingTop: 16,
					height: '53%',
					paddingBottom: 11,
				} }
			>
				<Media id={ mediaId } />
			</CardMedia>
			<CardBody
				style={ {
					marginBottom: 16,
					display: 'flex',
					flexDirection: 'column',
					height: '47%',
					justifyContent: 'space-between',
					padding: 0,
				} }
			>
				<Flex>
					<FlexItem style={ { width: '100%', textAlign: 'center' } }>
						<p style={ { marginBottom: 8 } }>{ title }</p>
						{ showNoProductDataMessage && (
							<p>
								{ __(
									'Product data not available in Edit mode.',
									'wpplugz-shoppable-image-pro'
								) }
							</p>
						) }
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
									{ __(
										`Select`,
										'wpplugz-shoppable-image-pro'
									) }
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
									{ __(
										'Remove',
										'wpplugz-shoppable-image-pro'
									) }
								</Button>
							</FlexItem>
							<span style={ { width: 8 } } />
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ onChange }
								>
									{ __(
										'Change',
										'wpplugz-shoppable-image-pro'
									) }
								</Button>
							</FlexItem>
						</Flex>
					</>
				) }
			</CardBody>
		</div>
	);
};

export default Card;
