import { LegacyColor } from '@wordpress/components/build-types/color-picker/types';
import { Properties } from 'csstype';
import { WP_Post } from 'wp-types';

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
	meta?: Record< string, any >;
	content?: {
		raw?: string;
	};
	excerpt?: {
		raw?: string;
	};
	product_type: string;
} & WP_Post;

export type FeaturedMedia = {
	id: number;
};

export type WooCommerceProductMeta = {
	_price?: string;
	_sku?: string;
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
} & WP_Post;

export type Dot = {
	id: DotId;
	product_id: WooCommerceproduct_id;
	x: xCoordinate;
	y: yCoordinate;
	dot_color: Properties[ 'color' ] | LegacyColor;
	icon_color: Properties[ 'color' ] | LegacyColor;
	dot_type: string;
	icon_type: string;
	description?: string;
	show_description?: boolean;
	pre_hovered?: boolean;
	show_product_image?: boolean;
	show_dot_animation?: boolean;
};

export type Dots = Dot[];

export type DotStyle = {
	type: string;
	icon: string;
	color: string;
	iconColor: string;
};

export type ClickXY = [ number, number ];
