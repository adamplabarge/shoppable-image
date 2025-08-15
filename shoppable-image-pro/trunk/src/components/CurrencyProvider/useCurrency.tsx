import { useContext } from '@wordpress/element';
import { CurrencyContext } from './CurrencyProvider';

export const useCurrency = () => {
	const context = useContext( CurrencyContext );
	if ( context === undefined ) {
		throw new Error( 'useCurrency must be used within a CurrencyProvider' );
	}
	return context;
};
