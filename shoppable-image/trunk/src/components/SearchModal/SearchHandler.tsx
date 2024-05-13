import { useEntityRecords } from "@wordpress/core-data";

const SearchHandler = ({ postType, searchValue, render }) => {

    const query = searchValue ? { 
        search: searchValue,
        _embed: true,
        ...(postType === 'product' && { meta_key: 'sky', meta_value: searchValue } )
    } : {};

    const options = {
        enabled: Boolean(searchValue),
    }

    const { hasResolved, isResolving, records, status } = useEntityRecords('postType', postType, query, options);

    return render({ records, status, isResolving, hasResolved });
}

export default SearchHandler;