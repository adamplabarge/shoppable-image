/** */
type DotId = number;

/** */
type WooCommerceproduct_id = number;

/** */
type xCoordinate = number;

/** */
type yCoordinate = number;

/** */
type MediaThumbnail = {
	source_url: string;
};

/** */
type MeidaSizes = {
	thumbnail: MediaThumbnail;
	woocommerce_thumbnail: MediaThumbnail;
};

/** */
type MediaDetails = {
	width: number;
	height: number;
	sizes: MeidaSizes;
};

/** */
type WPPostId = number;

/** */
export interface iPost {
	id: number;
	_embedded?: object;
	title: {
		rendered?: string;
		raw?: string;
	};
	featured_media?: WPPostId;
}

/** */
export interface iFeaturedMedia {
	id: number;
}

/** */
export interface iPostTypeMedia {
	_embedded?: {
		'wp:featuredmedia': iFeaturedMedia[];
	};
	content?: {
		raw?: string;
	};
	source_url?: string;
	url?: string;
	media_details?: MediaDetails;
	id: WPPostId;
	alt_text?: string;
}

/** */
export interface iDot {
	id: DotId;
	product_id: WooCommerceproduct_id;
	x: xCoordinate;
	y: yCoordinate;
}

/** */
export interface iDotStyle {
	type: string;
	icon: string;
	color: string;
	iconColor: string;
}

/** */
export interface iBlock {
	attributes: any; // eslint-disable-line @typescript-eslint/no-explicit-any
	setAttributes: ( arg0: any ) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
}
