import apiFetch from '@wordpress/api-fetch';
import { useEffect, useState } from '@wordpress/element';

type NeededSettings = {
	dot: string;
	icon: string;
	dotColor: string;
	iconColor: string;
	showProductImage: boolean;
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
