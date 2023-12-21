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

	/**
	 * A util to handle setting the dots attributes.
	 * Can either be a single dot or all dots.
	 * 
	 * @param {object || obect[]} dot 
	 */
	const setDotAttribute = (args) => {
		if (args instanceof Array) {
			setAttributes({
				dots: args
			})
		} else if (args instanceof Object) {
			setAttributes({
				dots: [...dots, args],
			})
		}
	}

	/**
	 * A util to create the new dot id. If dots has lenght, 
	 * it only counts those with a product id.
	 *
	 * @returns {number}
	 */
	const createDotIndex = () => {
		if (!dots.length)
			return 1

		return Math.max(...dots.map(({ id }) => id)) + 1
	}

	/**
	 * A util to create a new dot object with id.
	 * 
	 * @param {number} x 
	 * @param {number} y 
	 */
	const createNewDot = (x, y) => {
		const id = createDotIndex()

		const dot = {
			...DOT,
			x,
			y,
			id,
		}

		return dot
	}

	/**
	 * A util to get the click x y coordinates.
	 * 
	 * @param {document#event:onClick} e
	 * @returns {number[]}
	 */
	const getClickXY = (e) => {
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

		return [x, y]
	}

	/**
	 * The core logic flow of adding a dot.
	 * 
	 * @param {document#event:onClick} e 
	 */
	const handleAddNewProductDot = (e) => {
		e.preventDefault()
		e.stopPropagation()

		if (addingDot && imgRef && imgRef?.current) {
			const [x, y] = getClickXY(e)

			const dot = createNewDot(x, y)

			setDotAttribute(dot)
			setAddingDot(false)
			setShowSearch(true)
		}
	}

	/**
	 * A util to remove any dots without a product.
	 */
	const cleanUpDots = () => {
		const nextDots = dots.filter(dot => dot?.productId)

		setAttributes({
			dots: nextDots
		})
	}

	/**
	 * Event handler for the media select from the WordPress add media modal.
	 * 
	 * @param {object} media 
	 */
	const handleOnSelectMedia = (media) => {
		const { id } = media
		
		setCurrentMedia(media)
		
		wp.data.dispatch( 'core/editor' ).editPost({ featured_media: id })
	}

	/**
	 * Event handler for selecting a search result. In this case, a WooCommerce product.
	 * ReplacingId is used to know if a dot exist and the product is being replaced.
	 * 
	 * @type {(param:object) => void}
	 */
	const handleOnSearchSelect = useCallback(({ id }) => {
		const nextDots = dots.map((dot) => {
			// a new dot is '' and replacing dot has an id
			if (dot?.productId === '' || dot?.id === replacingId) {
				return {
					...dot,
					productId: id,
				}
			}
			return dot
		})

		setDotAttribute(nextDots)

		if (replacingId) {
			setReplacingId(null)
		}

	}, [replacingId, dots])

	/**
	 * Event handler for closing the search modal.
	 */
	const handleOnSearchClose = () => {
		setShowSearch(false)
		cleanUpDots()
	}

	/**
	 * Event handler which sets the Editor component into adding dot mode.
	 */
	const handleAddDot = () => {
		setAddingDot(!addingDot)
	}

	/**
	 * Event to handle cancel add dot mode.
	 */
	const handleCancelAddDot = () => {
		setShowSearch(false)
		cleanUpDots()
		setAddingDot(!addingDot)
	}

	/**
	 * Event handler to remove a dot from dots.
	 * @param {number} removeId 
	 */
	const handleOnRemove = (removeId) => {
		const nextDots = dots.filter(({ id }) => id !== removeId)

		setDotAttribute(nextDots)
	}

	/**
	 * Event handler to change the product associated with a dot.
	 * @param {number} id 
	 */
	const handleOnChange = (id) => {
		setReplacingId(id)
		setShowSearch(true)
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
								onSelect={handleOnSelectMedia}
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
								onSelect={handleOnSelectMedia}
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
				onClose={handleOnSearchClose}
				postType={WOO_COMMERCE_POST_TYPE}
				title={__("Select Product", TEXT_DOMAIN)}
				placeholder={__("Search for WooCommerce Product", TEXT_DOMAIN)}
			/>
		</Placeholder>
	)
}

export default Editor
