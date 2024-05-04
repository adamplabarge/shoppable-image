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

type iFetchResponse = [
	result: any[],
	isLoading: boolean,
	statusCode: number,
	refresh: () => void,
]

/**
 * Fetch data.
 * @param {iFetch} param0
 * @return {iFetchResponse}
 */
export function useFetch( {
	path,
	method,
	data,
	start,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
iFetch ): iFetchResponse {
	const [result, setResult] = useState< any[] >( [] );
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
			console.error( err );
		}

		setLoading( false );
	}, [ data, isLoading, method, path ] );

	useEffect(() => {
		if (start) {
			fetchData();
		}
	}, [start, fetchData]);

	const refresh = () => {
		fetchData();
	};

	return [result, isLoading, statusCode, refresh];
}

/**
 * GET JSON interface.
 */
export interface iUseWpJson {
	restBase: string | boolean;
	start: boolean;
	/* The rest of the props */
  [x:string]: any;
}

/**
 * A helper function that fetches data from the WordPress REST API.
 * It expects an object with the following properties:
 * - restBase: the REST API endpoint to fetch data from.
 * - start: whether to start fetching data immediately.
 * - ...args: query parameters.
 * @param param0 
 * @returns iFetchResponse
 */
export function useQueryWpJson( {
	restBase,
	start,
	...args
}: iUseWpJson ) {
	const queryString = createQueryString( args );
	const path = `/wp-json/wp/v2/${ restBase ? restBase : '' }?${ queryString }&_embed`;
	return useFetch( { path, method: 'GET', start } );
}
