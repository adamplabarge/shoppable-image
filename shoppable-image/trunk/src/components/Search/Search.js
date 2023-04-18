import { SearchControl } from '@wordpress/components';
import Results from './Results'

const Search = ({
  className,
  onChange,
  term,
  hasResolved,
  data,
  onClick,
  help,
  placeholder = ''
}) => {

  return (
    <div className={className}>
      <SearchControl
        onChange={onChange}
        value={term}
        help={help}
        placeholder={placeholder}
      />
      <Results
        hasResolved={hasResolved}
        data={data}
        onClick={onClick}
        term={term}
      />
    </div>
  )
}

export default Search