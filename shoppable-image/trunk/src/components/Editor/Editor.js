import { useState, useRef, useContext, useCallback } from "react"
import { useBlockProps } from '@wordpress/block-editor'
import { TEXT_DOMAIN, ALLOWED_MEDIA_TYPES, DOT, WOO_COMMERCE_POST_TYPE } from "../../constants"
import { __ } from '@wordpress/i18n'
import { Button, Spinner, Placeholder, Flex, FlexItem } from '@wordpress/components'
import { MediaUpload, MediaUploadCheck } from '@wordpress/blockEditor'
import SearchModal from "../SearchModal"
import View from "../View"
import { MediaContext } from "./MediaProvider"

const Editor = (props) => {

	const {
		attributes: { dots = [] },
		setAttributes,
	} = props

	const imgRef = useRef(null)

	const { hasResolved, currentMedia, setCurrentMedia } = useContext(MediaContext)

	const [addingDot, setAddingDot] = useState(false)
	const [showSearch, setShowSearch] = useState(false)
	const [replacingId, setReplacingId] = useState(null)

	const onSelectMedia = (media) => {
		const { id } = media
		
		setCurrentMedia(media)
		
		wp.data.dispatch( 'core/editor' ).editPost({ featured_media: id })
	}

	const handleOnSearchSelect = useCallback(({ id }) => {
		const nextDots = dots.map((dot) => {
			if (dot?.productId === '' || dot?.id === replacingId) {
				return {
					...dot,
					productId: id,
				}
			}
			return dot
		})

		if (replacingId) {
			setReplacingId(null)
		}

		setAttributes({
			dots: nextDots,
		})
	}, [replacingId, dots])

	const createDotIndex = () => {
		if (!dots.length)
			return 1

		return Math.max(...dots.map(({ id }) => id)) + 1
	}

	const createNewDot = (x, y) => {
		const id = createDotIndex()

		const dot = {
			...DOT,
			x,
			y,
			id,
		}

		setAttributes({
			dots: [...dots, dot],
		})
	}

	const handleAddDot = () => {
		setAddingDot(!addingDot)
	}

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

	const handleOnChange = (id) => {
		setReplacingId(id)
		setShowSearch(true)
	}

	const handleAddNewProductDot = (e) => {
		e.preventDefault()
		e.stopPropagation()

		if (addingDot && imgRef && imgRef.current) {
			const { current } = imgRef

			const rect = current.getBoundingClientRect()
			const offset = {
				top: rect.top + window.scrollY,
				left: rect.left + window.scrollX,
			}

			const xOffset = e.pageX - offset.left
			const yOffset = e.pageY - offset.top

			const x = (xOffset / rect.width).toFixed(2)
			const y = (yOffset / rect.height).toFixed(2)

			createNewDot(x, y)
			setAddingDot(false)
			setShowSearch(true)
		}
	}

	const cleanUpDots = () => {
		const nextDots = dots.filter(dot => dot?.productId)

		setAttributes({
			dots: nextDots
		})
	}

	const handleOnModelClose = () => {
		setShowSearch(false)
		cleanUpDots()
	}

	const blockProps = useBlockProps()

	return (
		<Placeholder
			{...blockProps}
			label={__("Shoppable Image", TEXT_DOMAIN)}
			instructions={__("Instructions in case this is not obvious.", TEXT_DOMAIN)}
		>
			{!hasResolved && <Spinner />}
			{(!currentMedia && hasResolved) && (
				<Flex>
					<FlexItem>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={onSelectMedia}
								value={currentMedia?.id}
								allowedTypes={ALLOWED_MEDIA_TYPES}
								render={({ open }) => (
									<Button
										variant="primary"
										onClick={open}
									>
										{__("Choose an image", TEXT_DOMAIN)}
									</Button>
								)}
							/>
						</MediaUploadCheck>
					</FlexItem>
				</Flex>
			)}
			{currentMedia && (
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
							media={currentMedia}
							dots={dots}
							onRemove={handleOnRemove}
							onChange={handleOnChange}
							editable
						/>
					</FlexItem>
				</Flex>
			)}
			{currentMedia && (
				<Flex>
					<FlexItem>
						<MediaUploadCheck>
							<MediaUpload
								title={__("Replace image", TEXT_DOMAIN)}
								value={currentMedia?.id}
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
				placeholder={__("Search for WooCommerce Product", TEXT_DOMAIN)}
			/>
		</Placeholder>
	)
}

export default Editor
