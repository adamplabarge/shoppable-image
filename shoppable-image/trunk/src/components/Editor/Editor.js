import { useState, useRef } from "react";
import { useSelect } from "@wordpress/data";
import { useBlockProps } from '@wordpress/block-editor';
import { TEXT_DOMAIN, ALLOWED_MEDIA_TYPES, DOT, WOO_COMMERCE_POST_TYPE } from "../../constants";
import { __ } from '@wordpress/i18n'
import { Button, Spinner, Placeholder, Flex, FlexItem } from '@wordpress/components';
import { MediaUpload, MediaUploadCheck } from '@wordpress/blockEditor';
import SearchModal from "../SearchModal";
import View from "./View";

const Editor = (props) => {

	const {
		attributes: { mediaPaddingBottom, mediaId, dots = [] },
		setAttributes,
	} = props;

	const imgRef = useRef(null);

	const [addingDot, setAddingDot] = useState(false);
	const [showSearch, setShowSearch] = useState(false)

	const { media, hasResolved } = useSelect((select) => {

		const mediaId = [props.attributes.mediaId]
		return {
			media: select('core').getMedia(...mediaId),
			hasResolved: select('core').hasFinishedResolution('getMedia', mediaId),
		}
	});

	const onSelectMedia = ({ id, url, height, width }) => {
		setAttributes({
			mediaId: id,
			mediaUrl: url,
			mediaPaddingBottom: ((height - width) / width + 1) * 100,
		});
	};

	const handleOnSearchSelect = ({ id }) => {
		const nextDots = dots.map((dot) => {
			if (dot.productId === '') {
				return {
					...dot,
					productId: id,
				};
			}
			return dot;
		});

		setAttributes({
			dots: nextDots,
		});
	};

	const createDotIndex = () => {
		if (!dots.length)
			return 1

		return Math.max(...dots.map(({ id }) => id)) + 1;
	}

	const createNewDot = (x, y) => {
		const id = createDotIndex()

		const dot = {
			...DOT,
			x,
			y,
			id,
		};

		setAttributes({
			dots: [...dots, dot],
		});
	};

	const handleAddDot = () => {
		setAddingDot(!addingDot);
	};

	const handleCancelAddDot = () => {
		setShowSearch(false)
		cleanUpDots()
		setAddingDot(!addingDot)
	}

	const handleOnRemove = (removeId) => {
		const nextDots = dots.filter(({ id }) => id !== removeId)

		setAttributes({
			dots: nextDots
		})
	}

	const handleAddNewProductDot = (e) => {
		e.preventDefault();
		e.stopPropagation();

		if (addingDot && imgRef && imgRef.current) {
			const { current } = imgRef;

			const rect = current.getBoundingClientRect();
			const offset = {
				top: rect.top + window.scrollY,
				left: rect.left + window.scrollX,
			};

			const xOffset = e.pageX - offset.left;
			const yOffset = e.pageY - offset.top;

			const x = (xOffset / rect.width).toFixed(2);
			const y = (yOffset / rect.height).toFixed(2);

			createNewDot(x, y);
			setAddingDot(false);
			setShowSearch(true)
		}
	};

	const cleanUpDots = () => {
		const nextDots = dots.filter(dot => dot?.productId)

		setAttributes({
			dots: nextDots
		});
	}

	const handleOnModelClose = () => {
		setShowSearch(false)
		cleanUpDots()
	}

	const blockProps = useBlockProps();

	return (
		<Placeholder
			{...blockProps}
			label={__("Shoppable Image", TEXT_DOMAIN)}
			instructions={__("Instructions in case this is not obvious.", TEXT_DOMAIN)}
		>
			{!hasResolved && <Spinner />}
			{(media == undefined && hasResolved) && (
				<Flex>
					<FlexItem>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={onSelectMedia}
								value={mediaId}
								allowedTypes={ALLOWED_MEDIA_TYPES}
								render={({ open }) => (
									<Button
										variant="primary"
										className={
											mediaId === 0
												? "editor-post-featured-image__toggle"
												: "editor-post-featured-image__preview"
										}
										onClick={open}
									>
										{mediaId === 0 && __("Choose an image", TEXT_DOMAIN)}
									</Button>
								)}
							/>
						</MediaUploadCheck>
					</FlexItem>
				</Flex>
			)}
			{media !== undefined && (
				<Flex>
					<FlexItem style={{flex: 1}}>
						<Button
							onClick={addingDot ? handleCancelAddDot : handleAddDot}
							variant={addingDot ? 'secondary' : 'primary'}
						>
							{addingDot ? __("Cancel", TEXT_DOMAIN) : __("Add Dot", TEXT_DOMAIN)}
						</Button>
						<View
							ref={imgRef}
							onClick={handleAddNewProductDot}
							mediaUrl={media.source_url}
							mediaPaddingBottom={mediaPaddingBottom}
							dots={dots}
							onRemove={handleOnRemove}
							showOverlay={addingDot}
							overlayText={"Some instructions."}
						/>
					</FlexItem>
				</Flex>
			)}
			{(mediaId !== 0 && hasResolved) && (
				<Flex>
					<FlexItem>
						<MediaUploadCheck>
							<MediaUpload
								title={__("Replace image", TEXT_DOMAIN)}
								value={mediaId}
								onSelect={onSelectMedia}
								allowedTypes={["image"]}
								render={({ open }) => (
									<Button
										style={{ marginTop: 10 }}
										onClick={open}
										variant="secondary"
									>
										{__("Replace image", TEXT_DOMAIN)}
									</Button>
								)}
							/>
						</MediaUploadCheck>
					</FlexItem>
				</Flex>
			)}
			<SearchModal
				isOpen={showSearch}
				onSelect={handleOnSearchSelect}
				onClose={handleOnModelClose}
				postType={WOO_COMMERCE_POST_TYPE}
				title={__("Select Product", TEXT_DOMAIN)}
			/>
		</Placeholder>
	);
};

export default Editor;
