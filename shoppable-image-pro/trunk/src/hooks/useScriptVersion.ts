import { useEffect, useState } from '@wordpress/element';

/**
 * This hook returns the version of a script element by its id.
 * @param scriptId
 * @return string | null
 */
export const useScriptVersion = ( scriptId: string ): string | null => {
	const [ scriptVersion, setScriptVersion ] = useState< string | null >(
		null
	);

	useEffect( () => {
		const scriptElement = document.getElementById( scriptId );
		if ( scriptElement ) {
			const src = scriptElement.getAttribute( 'src' );
			const version = getVersionFromSrc( src );
			setScriptVersion( version );
		}
	}, [ scriptId ] );

	const getVersionFromSrc = ( src: string | null ): string => {
		if ( ! src ) {
			return 'Unknown';
		}
		const matches = src.match( /\?ver=(\d+(\.\d+)+)/ );
		return matches ? matches[ 1 ] : 'Unknown';
	};

	return scriptVersion;
};
