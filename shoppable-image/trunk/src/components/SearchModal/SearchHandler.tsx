import { useRef } from "react";
import { useEntityRecords } from "@wordpress/core-data";

const SearchHandler = ({ postType, searchValue, render }) => {

    const observerTarget = useRef(null);

    /**
     * The observer effect is used to trigger the search when the observer target is in view.
     * This is used to implement infinite scrolling.
     */
    // useEffect( () => {
    // 	const current = observerTarget.current;
    // 	const observer = new IntersectionObserver(
    // 		( entries ) => {
    // 			if ( entries[ 0 ].isIntersecting ) {
    // 				// If the observer target is in view and not loading and there are more results.
    // 				// Then search for more results.
    // 				// If auto load is disabled, then only search if there is a search value.
    // 				const autoLoad = disableAutoLoad ? Boolean(searchValue) : true;
    // 				if ( ! isLoading && ! noMoreResults && autoLoad ) {
    // 					search();
    // 				}
    // 			}
    // 		},
    // 		{ threshold: 1 }
    // 	);

    // 	if ( current ) {
    // 		observer.observe( current );
    // 	}

    // 	return () => {
    // 		if ( current ) {
    // 			observer.unobserve( current );
    // 		}
    // 	};
    // }, [ search, isLoading, observerTarget.current, noMoreResults, searchValue ] );


    const Observer = <div className="observerTarget" ref={ observerTarget }></div>


    const query = searchValue ? { 
        search: searchValue,
        _embed: true,
        ...(postType === 'product' && { meta_key: 'sky', meta_value: searchValue } )
    } : {};

    const options = {
        enabled: Boolean(searchValue),
    }

    const { hasResolved, isResolving, records, status } = useEntityRecords('postType', postType, query, options);



    return render({ records, status, isResolving, hasResolved, Observer });
}

export default SearchHandler;