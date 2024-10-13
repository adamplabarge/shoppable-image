import { useCurrency } from './useCurrency';

export const CurrencyDisplay = () => {
    const currency = useCurrency();

    return currency;
};

export default CurrencyDisplay;
