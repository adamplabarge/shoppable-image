import { useCallback, useEffect, useState } from 'react';

/**
 * Create a query string from an object.
 * @param {object} args
 * @return {string}
 */
function createQueryString( args: object ): string {
	return Object.keys( args )
		.map( ( arg ) => `${ arg }=${ args[ arg ] }` )
		.join( '&' );
}

/**
 * Fetch data interface.
 */
interface iFetch {
	path: string;
	method: string;
	data?: object;
	start: boolean;
}

/**
 * Fetch data.
 * @param {iFetch} param0
 * @return {[ result, isLoading, refresh, statusCode ]}
 */
export function useFetch( {
	path,
	method,
	data,
	start,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
iFetch ): Array< any > {
	const [ result, setResult ] = useState< undefined | object >();
	const [ isLoading, setLoading ] = useState( false );
	const [ statusCode, setCode ] = useState( -1 );

	const fetchData = useCallback( async () => {
		if ( isLoading ) {
			return;
		}

		setLoading( true );

		const staticURL = path;

		const response = await fetch( staticURL, {
			headers:
				data === undefined
					? {}
					: { 'Content-Type': 'application/json' },
			...( data !== undefined && { body: JSON.stringify( data ) } ),
			method,
		} );

		setCode( response.status );

		try {
			const text = await response.text();
			const json = JSON.parse( text );
			setResult( json );
		} catch ( err ) {
			setResult( {} );
		}

		setLoading( false );
	}, [ data, isLoading, method, path ] );

	useEffect( () => {
		if ( start ) {
			fetchData();
		}
	}, [ start, fetchData ] );

	const refresh = () => {
		fetchData();
	};

	return [ result, isLoading, refresh, statusCode ];
}

/**
 * GET request interface.
 */
interface iGet {
	path: string;
	start: boolean;
}
/**
 * GET request.
 * @param param0 
 * @returns function
 */
export function useGet( { path, start }: iGet ) {
	return useFetch( { path, method: 'GET', start } );
}

/**
 * POST request interface.
 */
interface iPost {
	path: string;
	start: boolean;
	data: object;
}

/**
 * POST request.
 * @param param0 
 * @returns array
 */
export function usePost( { path, start, data }: iPost ) {
	const fetchResult = useFetch( { path, method: 'POST', start, data } );
	return fetchResult;
}

/**
 * GET JSON interface.
 */
interface iGetWpJson {
	restBase: string | boolean;
	start: boolean;
}

/**
 * GET JSON request.
 * @param param0 
 * @returns function
 */
export function useGetWpJson( {
	restBase = false,
	start,
	...args
}: iGetWpJson ) {
	const queryString = createQueryString( args );
	const path = `/wp-json/wp/v2/${ restBase }?${ queryString }&_embed`;
	return useGet( { path, start } );
}
