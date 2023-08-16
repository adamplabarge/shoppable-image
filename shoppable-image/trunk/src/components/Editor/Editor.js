import { useState, useRef } from "react";
import { useSelect } from "@wordpress/data";
import { useBlockProps } from '@wordpress/block-editor';
import View from "../View";
import ProductSelector from "./ProductSelector";
import { TEXT_DOMAIN, ALLOWED_MEDIA_TYPES, DOT } from "../../constants";
import { __ } from '@wordpress/i18n'
import { Button, Spinner } from '@wordpress/components';
import { MediaUpload, MediaUploadCheck } from '@wordpress/blockEditor';
import "./editor.scss";


const Editor = (props) => {
	console.log(props)
	const {
		attributes: { mediaPaddingBottom, mediaId, dots = [] },
		setAttributes,
	} = props;

	const imgRef = useRef(null);

	const { media, hasResolved } = useSelect((select) => {

		const mediaId = [props.attributes.mediaId]
		return {
			media: select('core').getMedia(...mediaId),
			hasResolved: select('core').hasFinishedResolution('getMedia', mediaId),
		}
	});


	const [addingDot, setAddingDot] = useState(false);

	const onSelectMedia = ({ id, url, height, width }) => {
		setAttributes({
			mediaId: id,
			mediaUrl: url,
			mediaPaddingBottom: ((height - width) / width + 1) * 100,
		});
	};

	const handleProductSelector = (id, productId, shortName) => {
		const nextDots = dots.map((dot) => {
			if (dot.id === id) {
				return {
					...dot,
					productId,
					shortName,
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
			shortName: '',
			showImage: true,
			showDescription: false,
			showSku: false
		};

		setAttributes({
			dots: [...dots, dot],
		});
	};

	const handleAddDot = () => {
		setAddingDot(!addingDot);
	};

	const handleOnProductRemove = (removeId) => {
		const nextDots = dots.filter(({ id }) => id !== removeId)
		
		setAttributes({
			dots: nextDots
		})
	}

	const handleOnImageClick = (e) => {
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
			
		}
	};

	const blockProps = useBlockProps();

	return (
		<div {...blockProps}>
				<div className="shpimg__label">
					{__("Shoppable Image", TEXT_DOMAIN)}
					{!hasResolved && <Spinner />}	
				</div>
				<div className="shpimg-wrap">
					{media == undefined && (
						<MediaUploadCheck>
							<MediaUpload
								onSelect={onSelectMedia}
								value={mediaId}
								allowedTypes={ALLOWED_MEDIA_TYPES}
								render={({ open }) => (
									<Button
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
					)}
					{media !== undefined && (
						<div className="shpimg__layout--row">
							<div className="shpimg__layout--col shpimg-layout">
								<div className="shpimg-add-dot">
									<Button
										onClick={handleAddDot}
										variant="primary"
										disabled={addingDot}
									>
										{__("Add Dot", TEXT_DOMAIN)}
									</Button>
								</div>
								<View
									ref={imgRef}
									onClick={handleOnImageClick}
									mediaUrl={media.source_url}
									mediaPaddingBottom={mediaPaddingBottom}
									dots={dots}
								/>
							</div>
							<div className="shpimg__layout--col shpimg-editor">
								<div className="">
									<div className="">
										<h4 style={{margin: 0}} className="">{__("Dots", TEXT_DOMAIN)}</h4>
									</div>
								</div>
								<div className="">
									<div className="">
										<ul className="shpimg__product-selector">
											{dots.map((dot) => (
												<ProductSelector
													key={dot.id}
													{...dot}
													onChange={handleProductSelector}
													onRemove={handleOnProductRemove}
												/>
											))}
										</ul>
									</div>
								</div>
							</div>
						</div>
					)}
					{mediaId !== 0 && (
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
					)}
				</div>
		</div>
	);
};

export default Editor;
