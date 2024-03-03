import { useCallback, useEffect, useState } from 'react';

/**
 * @interface BaseProps {
 *   path:string,
 *   start:boolean
 * }
 *
 * @type {{
 *   method:"GET"|"HEAD",
 *   data?:never
 * }}  GetProps
 *
 * @type {{
 *   method:"POST"|"DELETE"|"PUT",
 *   data:object
 * }} PostProps
 *
 * @type  {{GetProps | PostProps}} ConditionalProps
 *
 * @type {{BaseProps & ConditionalProps}} Props
 *
 * @type {[
 *   data:object|undefined,
 *   isLoading:boolean,
 *   refresh:()=>void,
 *   statusCode:number
 * ]} FetchReturn
 */

/**
 *
 * @param {*} args
 * @return
 */
function createQueryString( args ) {
	return Object.keys( args )
		.map( ( arg ) => `${ arg }=${ args[ arg ] }` )
		.join( '&' );
}

/**
 *
 * @param {*} param0
 * @return
 */
export function useFetch( { path, method, data, start } ) {
	const [ result, setResult ] = useState();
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
			const data = JSON.parse( text );
			setResult( data );
		} catch ( err ) {
			setResult( {} );
		}

		setLoading( false );
	}, [ data, isLoading, statusCode ] );

	useEffect( () => {
		if ( start ) {
			fetchData();
		}
	}, [ start ] );

	const refresh = () => {
		fetchData();
	};

	return [ result, isLoading, refresh, statusCode ];
}

/**
 *
 * @param {*} param0
 * @return
 */
export function useGet( { path, start } ) {
	return useFetch( { path, method: 'GET', start } );
}

/**
 *
 * @param {*} param0
 * @return
 */
export function usePost( { path, start, data } ) {
	const fetchResult = useFetch( { path, method: 'POST', start, data } );
	return fetchResult;
}

/**
 *
 * @param {*} param0
 * @return
 */
export function getWpJson( { restBase = false, start, ...args } ) {
	const queryString = createQueryString( args );
	const path = `/wp-json/wp/v2/${ restBase }?${ queryString }&_embed`;
	return useGet( { path, start } );
}
