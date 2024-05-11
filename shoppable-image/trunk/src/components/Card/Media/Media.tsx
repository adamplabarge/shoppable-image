/**
 * The Media component.
 * 
 * This component is used to display a media element.
 */
import { useState, useEffect } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import { store as coreDataStore } from '@wordpress/core-data';
import { Spinner } from '@wordpress/components';
import { iPostTypeMedia } from 'common/types';

type TGetMediaFn = ( id: number | null ) => iPostTypeMedia;
interface iMediaProps {
	id: iPostTypeMedia[ 'id' ] | null;
}

/**
 * Get the thumbnail from the media.
 * 
 * @param media The media.
 * @return The thumbnail.
 */
const getThumbnail = ( media: iPostTypeMedia | null ) => {
	if ( ! media ) return '';
	if ( media.media_details?.sizes?.thumbnail?.source_url)
		return media.media_details.sizes.thumbnail.source_url;
	if ( media.media_details?.sizes?.woocommerce_thumbnail?.source_url)
		return media.media_details.sizes.woocommerce_thumbnail.source_url;
	return '';
};

/**
 * The Media component.
 */
const Media = ( { id = 0 }: iMediaProps ) => {

	// Set the loading state.
	const [ isLoading, setIsLoading ] = useState( true );

	// Get the media from the store.
	const { media } = useSelect(
		( select ) => {
			const store = select( coreDataStore ) as Partial< {
				getMedia: TGetMediaFn;
			} >;
			return {
				media:
					store.getMedia instanceof Function
						? store.getMedia( id )
						: null,
			};
		},
		[ id ]
	);

	// Set the loading state to false when the media is loaded.
	useEffect( () => {
		if ( media ) setIsLoading( false );
	}, [ media ] );

	const source_url = getThumbnail(media)
	const alt_text = media?.alt_text

	return (
		<div
			style={ {
				width: 150,
				height: 150,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			} }
		>
			{ isLoading ? (
				<Spinner onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}   />
			) : (
				<img
					style={ {
						maxWidth: 150,
						height: 'auto',
						boxShadow: 'rgba(0, 0, 0, 0.1) 0px 0px 0px 1px',
					} }
					className={ `wp-image-${ id } thumbnail` }
					src={ source_url }
					alt={ alt_text }
				/>
			) }
		</div>
	);
};

export default Media;
