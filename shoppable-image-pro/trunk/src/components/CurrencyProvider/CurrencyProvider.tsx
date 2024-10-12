import { createContext, useState, useEffect, ReactNode } from 'react';

// Define the type for the context
export type CurrencyContextType = string | undefined;

// Create the CurrencyContext with an initial value of undefined
export const CurrencyContext = createContext<CurrencyContextType>(undefined);

// CurrencyProvider component to fetch and provide the currency value
export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
    const [currency, setCurrency] = useState<string>('');

    useEffect(() => {
        const fetchCurrency = async () => {
            try {
                const response = await fetch('/wp-json/custom/v1/currency');
                const data = await response.json();
                setCurrency(data.currency);
            } catch (error) {
                console.error('Error fetching currency:', error);
            }
        };

        fetchCurrency();
    }, []);

    return (
        <CurrencyContext.Provider value={currency}>
            {children}
        </CurrencyContext.Provider>
    );
};

export default CurrencyProvider;