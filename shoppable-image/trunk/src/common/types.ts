/** */
type DotId = number

/** */
type WooCommerceProductId = number

/** */
type xCoordinate = number

/** */
type yCoordinate = number

/** */
type MediaThumbnail = {
	source_url: string
}

/** */
type MeidaSizes = {
	thumbnail: MediaThumbnail
}

/** */
type MediaDetails = {
	width: number,
	height: number,
	sizes: MeidaSizes
}

/** */
type WPPostId = number

/** */
export interface iDot {
	id: DotId
	productId: WooCommerceProductId
	x: xCoordinate
	y: yCoordinate
}

/** */
export interface iMedia {
	source_url?: string
	url?: string
	media_details: MediaDetails
	id: WPPostId
}

/** */
export interface iDotStyle {
	type: string
	icon: string
	color: string
	iconColor: string
}