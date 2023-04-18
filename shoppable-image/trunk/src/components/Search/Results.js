import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants";
import { Spinner } from '@wordpress/components';
import { decodeEntities } from '@wordpress/html-entities';
import './search.scss'


const Results = ({ term, hasResolved, data, onClick }) => {
  if (term && !hasResolved) {
    return <Spinner />;
  }
  
  if (hasResolved && !data?.length) {
    return <div>{__("No results.", TEXT_DOMAIN)}</div>;
  }

  if (!term && !hasResolved) {
    return null
  }

  return (
    <table className="shpimg__search-results wp-list-table widefat fixed striped table-view-list">
      <thead>
        <tr>
          <td className="shpimg__search-results-label">{__("Results", TEXT_DOMAIN)}:</td>
        </tr>
      </thead>
      <tbody>
        {data?.map((item) => (
          <tr key={item.id}>
            <td onClick={() => onClick(item)}>{decodeEntities(item.title.rendered)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Results