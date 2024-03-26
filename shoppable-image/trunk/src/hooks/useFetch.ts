import { useCallback, useEffect, useState } from 'react';

/**
 * Create a query string from an object
 * @param args
 */
function createQueryString( args: object ): string {
	return Object.keys( args )
		.map( ( arg ) => `${ arg }=${ args[ arg ] }` )
		.join( '&' );
}

/**
 * Fetch data from a URL
 */
interface iFetch {
	path: string;
	method: string;
	data?: object;
	start: boolean;
}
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
 *	GET request
 * @param {*} param0
 * @return
 */
interface iGet {
	path: string;
	start: boolean;
}
export function useGet( { path, start }: iGet ) {
	return useFetch( { path, method: 'GET', start } );
}

/**
 *	POST request
 * @param {*} param0
 * @return
 */
interface iPost {
	path: string;
	start: boolean;
	data: object;
}
export function usePost( { path, start, data }: iPost ) {
	const fetchResult = useFetch( { path, method: 'POST', start, data } );
	return fetchResult;
}

/**
 * PUT request
 * @param {*} param0
 * @return
 */
interface iGetWpJson {
	restBase: string | boolean;
	start: boolean;
}
export function useGetWpJson( {
	restBase = false,
	start,
	...args
}: iGetWpJson ) {
	const queryString = createQueryString( args );
	const path = `/wp-json/wp/v2/${ restBase }?${ queryString }&_embed`;
	return useGet( { path, start } );
}
