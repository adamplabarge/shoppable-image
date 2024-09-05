import { LegacyColor } from '@wordpress/components/build-types/color-picker/types';
import { Properties } from 'csstype';
import { Post as WordPressPost } from '@wordpress/core-data';

type DotId = number;


type WooCommerceproduct_id = number;


type xCoordinate = number;


type yCoordinate = number;


type MediaThumbnail = {
	source_url: string;
};


type MeidaSizes = {
	thumbnail: MediaThumbnail;
	woocommerce_thumbnail: MediaThumbnail;
};


type MediaDetails = {
	width: number;
	height: number;
	sizes: MeidaSizes;
};


export type WPPostId = number;


export type Post = {
	id: WPPostId;
	_embedded?: object;
	title: {
		rendered?: string;
		raw?: string;
	};
	featured_media?: WPPostId;
} & WordPressPost;


export type FeaturedMedia = {
	id: number;
};


export type PostTypeMedia = {
	_embedded?: {
		'wp:featuredmedia': FeaturedMedia[];
	};
	content?: {
		raw?: string;
	};
	source_url?: string;
	url?: string;
	media_details?: MediaDetails;
	id: WPPostId;
	alt_text?: string;
} & WordPressPost;


export type Dot = {
	id: DotId;
	product_id: WooCommerceproduct_id;
	x: xCoordinate;
	y: yCoordinate;
	dotColor: Properties['color'] | LegacyColor;
	iconColor: Properties['color'] | LegacyColor;
	dotShape: string;
	iconShape: string;
};

export type Dots = Dot[];


export type DotStyle = {
	type: string;
	icon: string;
	color: string;
	iconColor: string;
};


export type Block = {
	attributes: any; // eslint-disable-line @typescript-eslint/no-explicit-any
	setAttributes: ( arg0: any ) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export type ClickXY = [ number, number ];
