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
	__experimentalText as Text,
} from '@wordpress/components';
import Media from 'components/Card/Media';
import { PostTypeMedia, WooCommerceProductMeta, Post } from 'common/types';
import { CurrencyDisplay } from 'components/CurrencyProvider/CurrencyDisplay';
import { WOO_COMMERCE_POST_TYPE } from 'common/constants';

type CardProps = {
	mediaId: PostTypeMedia[ 'id' ];
	title: string | null;
	onRemove?: () => void;
	onEdit?: () => void;
	onSelect?: () => void;
	editable: boolean;
	meta?: WooCommerceProductMeta;
	postType?: string;
	productType?: string;
};

const Card = ( {
	mediaId = 0,
	title = '',
	onRemove,
	onEdit,
	onSelect,
	editable = false,
	meta,
	postType,
	productType,
}: CardProps ) => {
	// Show the edit controls if the card is editable and the onRemove and onEdit functions are defined.
	const showEditControls =
		editable && onRemove instanceof Function && onEdit instanceof Function;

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
					height: '50%',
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
					height: '50%',
					justifyContent: 'space-between',
					padding: 0,
				} }
			>
				<Flex direction="column" justify="space-around">
					<FlexItem style={ { width: '100%', textAlign: 'center' } }>
						<Text style={ { marginBottom: 8 } }>{ title }</Text>
					</FlexItem>
					{ postType === WOO_COMMERCE_POST_TYPE && (
						<FlexItem>
							<ProductMetaData
								meta={ meta }
								productType={ productType }
							/>
						</FlexItem>
					) }
				</Flex>
				{ showSelectControls && (
					<>
						<Flex justify="center">
							<FlexItem>
								<Button
									variant="secondary"
									onClick={ (e: React.MouseEvent<HTMLButtonElement>) => {
										e.stopPropagation();
										onSelect();
									} }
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
									onClick={ (e: React.MouseEvent<HTMLButtonElement>) => {
										e.stopPropagation();
										onRemove();
									} }
								>
									{ __(
										'Remove',
										'wpplugz-shoppable-image-pro'
									) }
								</Button>
							</FlexItem>
							<FlexItem>
								<Button variant="secondary" onClick={ (e: React.MouseEvent<HTMLButtonElement>) => {
									e.stopPropagation();
									onEdit();
								} }>
									{ __(
										'Edit Dot',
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

const ProductMetaData = ( {
	meta,
	productType,
}: {
	meta?: WooCommerceProductMeta;
	productType?: Post[ 'product_type' ];
} ) => {
	return (
		<Flex style={ { padding: '0 10px 10px' } } justify="left">
			<FlexItem style={ { flexDirection: 'column' } }>
				<Text
					style={ { display: 'inline-block', fontWeight: 'lighter' } }
				>
					{ __( 'Price', 'wpplugz-shoppable-image-pro' ) }:{ ' ' }
					{ (
						<>
							<CurrencyDisplay /> { meta?._price }
						</>
					) || 'N/A' }
				</Text>
				{ meta?._sku && (
					<Text
						style={ {
							display: 'inline-block',
							fontWeight: 'lighter',
						} }
					>
						{ __( 'SKU', 'wpplugz-shoppable-image-pro' ) }:{ ' ' }
						{ meta?._sku || 'N/A' }
					</Text>
				) }

				<Text
					style={ { display: 'inline-block', fontWeight: 'lighter' } }
				>
					{ __( 'Product Type', 'wpplugz-shoppable-image-pro' ) }:{ ' ' }
					{ productType || 'N/A' }
				</Text>
			</FlexItem>
		</Flex>
	);
};
