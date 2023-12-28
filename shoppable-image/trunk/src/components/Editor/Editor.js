import { useState, useRef, useContext } from "react"
import { useBlockProps } from '@wordpress/block-editor'
import { TEXT_DOMAIN, ALLOWED_MEDIA_TYPES, DOT, WOO_COMMERCE_POST_TYPE } from "../../constants"
import { __ } from '@wordpress/i18n'
import { Button, Spinner, Placeholder, Flex, FlexItem, Notice } from '@wordpress/components'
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

	/**
	 * A util to handle setting the dots attributes.
	 * Can either be a single dot or all dots.
	 * 
	 * @param {object || obect[]} dot 
	 */
	const setDotAttribute = (data) => {
		if (data instanceof Array) {
			setAttributes({
				dots: data
			})
		} else if (data instanceof Object) {
			setAttributes({
				dots: [...dots, data],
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
	 * @param {number} product_id 
	 */
	const createNewDot = (x, y, product_id) => {
		const id = createDotIndex()

		const dot = {
			...DOT,
			x,
			y,
			product_id,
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
	const handleAddNewDot = (e) => {
		e.preventDefault()
		e.stopPropagation()

		const next = nextBuildStep()
		presistentStorage.current.buildDot = next(e)

		setShowSearch(true)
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
	 * 
	 * @param {document#event:onClick | null} e 
	 * @param {string} productId
	 * @returns 
	 */
	const buildDot = (e) => (productId) => {
		const [x, y] = !presistentStorage.current.updatingDot
			? getClickXY(e)
			: [
				presistentStorage.current.updatingDot.x,
				presistentStorage.current.updatingDot.y
			]

		if (presistentStorage.current.updatingDot) {
			const foundDot = dots.find(d => d.id === presistentStorage.current.updatingDot.id)
			const dot = {
				...foundDot,
				productId
			}
			presistentStorage.current.updatingDot = null
			setDotAttribute(dot)

		} else {
			const dot = createNewDot(x, y, productId)
			setDotAttribute(dot)
			setAddingDot(false)
		}
	}

	/**
	 * 
	 */
	const presistentStorage = useRef({
		buildDot
	})

	/**
	 * 
	 */
	const nextBuildStep = () => presistentStorage.current.buildDot || buildDot

	/**
	 * 
	 */
	const cancelBuildDot = () => {
		presistentStorage.current.buildDot = buildDot
	}

	/**
	 * Event handler for the media select from the WordPress add media modal.
	 * 
	 * @param {object} media 
	 */
	const handleOnSelectMedia = (media) => {
		const { id } = media

		setCurrentMedia(media)

		wp.data.dispatch('core/editor').editPost({ featured_media: id })
	}

	/**
	 * Event handler for selecting a search result. In this case, a WooCommerce product.
	 * ReplacingId is used to know if a dot exist and the product is being replaced.
	 * 
	 * @param {{id: number}} id
	 */
	const handleOnSearchSelect = ({ id }) => {
		const next = nextBuildStep()
		presistentStorage.current.buildDot = next(id)
	}

	/**
	 * Event handler for closing the search modal.
	 */
	const handleOnSearchClose = () => {
		setShowSearch(false)
	}

	/**
	 * Event handler which sets the Editor component into adding dot mode.
	 */
	const handleAddDot = () => {
		const nextState = !addingDot
		setAddingDot(nextState)

		if (nextState === false)
			cancelBuildDot()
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
	 * @param {object} dot 
	 */
	const handleOnChange = (dot) => {
		presistentStorage.current.updatingDot = dot

		const next = nextBuildStep()
		presistentStorage.current.buildDot = next(null)

		setShowSearch(true)
	}

	const blockProps = useBlockProps()

	return (
		<Placeholder
			{...blockProps}
			label={__("Shoppable Image", TEXT_DOMAIN)}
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
			{currentMedia && (<>
				<Flex justify="flex-start" align="center" style={{height: 50, marginBottom: 10}}>
					<FlexItem>
						<div style={{paddingTop: 5}}>
							<Button
								onClick={addingDot ? handleCancelAddDot : handleAddDot}
								variant={addingDot ? 'secondary' : 'primary'}
							>
								{addingDot ? __("Cancel", TEXT_DOMAIN) : __("Add Dot", TEXT_DOMAIN)}
							</Button>
						</div>
					</FlexItem>
					<FlexItem style={{width: '100%'}}>
						<div>
							{
								addingDot && <>
									<Notice status="info" isDismissible={false}>
										{ __("Click on the image to where dot should be located.", TEXT_DOMAIN) }
									</Notice>
								</>
									
							}
						</div>
					</FlexItem>
				</Flex>
				<Flex>
					<FlexItem style={{ flex: 1 }}>
						<View
							ref={imgRef}
							onClick={handleAddNewDot}
							media={currentMedia}
							dots={dots}
							onRemove={handleOnRemove}
							onChange={handleOnChange}
							hidePopovers={showSearch}
							editable
						/>
					</FlexItem>
				</Flex>
			</>)}
			{currentMedia && (
				<Flex>
					<FlexItem>
						<div style={{ paddingTop: 10 }}>
							<MediaUploadCheck>
								<MediaUpload
									title={__("Replace image", TEXT_DOMAIN)}
									value={currentMedia?.id}
									onSelect={handleOnSelectMedia}
									allowedTypes={["image"]}
									render={({ open }) => (
										<Button
											onClick={open}
											variant="secondary"
										>
											{__("Replace image", TEXT_DOMAIN)}
										</Button>
									)}
								/>
							</MediaUploadCheck>
						</div>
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
