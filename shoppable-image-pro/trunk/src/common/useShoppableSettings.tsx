import apiFetch from '@wordpress/api-fetch';
import { useEffect, useState } from '@wordpress/element';
import { Dot } from 'common/types';

type NeededSettings = {
	dot: Dot[ 'dot_type' ];
	icon: Dot[ 'icon_type' ];
	dotColor: Dot[ 'dot_color' ];
	iconColor: Dot[ 'icon_color' ];
	showProductImage: Dot[ 'show_product_image' ];
	showDotAnimation: Dot[ 'show_dot_animation' ];
};

const useShoppableSettings = (): {
	settings: NeededSettings | null;
	isLoading: boolean;
} => {
	const [ settings, setSettings ] = useState< NeededSettings | null >( null );
	const [ isLoading, setIsLoading ] = useState< boolean >( true );

	useEffect( () => {
		apiFetch( { path: '/wp/v2/settings' } )
			.then( ( res ) => {
				const full = res as Record< string, unknown >;

				setSettings( {
					dot: full.wpplugz_shoppable_image_dot_global as string,
					icon: full.wpplugz_shoppable_image_dot_icon_global as string,
					dotColor:
						full.wpplugz_shoppable_image_dot_color_global as string,
					iconColor:
						full.wpplugz_shoppable_image_dot_icon_color_global as string,
					showProductImage: Boolean(
						full.wpplugz_shoppable_image_show_product_image_global
					),
					showDotAnimation: Boolean(
						full.wpplugz_shoppable_image_show_dot_animation_global
					)
				} );
			} )
			.catch( ( err ) => {
				console.error( 'Error fetching settings:', err );
			} )
			.finally( () => {
				setIsLoading( false );
			} );
	}, [] );

	return { settings, isLoading };
};

export { useShoppableSettings };
