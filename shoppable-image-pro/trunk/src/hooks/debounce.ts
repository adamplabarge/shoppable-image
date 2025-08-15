/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState, useEffect } from '@wordpress/element';

/**
 *
 * @param func  The original, non debounced function (You can pass any number of args to it)
 * @param delay The delay (in ms) for the function to return
 * @return The debounced function, which will run only if the debounced function has not been called in the last (delay) ms
 */

export function useDebounce< T extends ( ...args: any[] ) => void >(
	func: T,
	delay: number = 250
): T {
	const [ timer, setTimer ] = useState< NodeJS.Timeout | null >( null );

	const debouncedFunction = ( ...args: Parameters< T > ) => {
		if ( timer ) {
			clearTimeout( timer );
		}
		const newTimer = setTimeout( () => {
			func( ...args );
		}, delay );
		setTimer( newTimer );
	};

	useEffect( () => {
		return () => {
			if ( timer ) {
				clearTimeout( timer );
			}
		};
	}, [ timer ] );

	return debouncedFunction as T;
}
