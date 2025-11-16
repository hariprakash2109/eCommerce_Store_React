import React, { createContext, useState, useEffect } from "react";

export const CurrencyContext = createContext();

const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState("INR"); // Default currency set to INR
// Default currency
  const [rates, setRates] = useState({});
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Track API errors

  useEffect(() => {
    const fetchRates = async () => {
      try {
        console.log("Fetching exchange rates...");

        const res = await fetch("https://api.exchangerate-api.com/v4/latest/INR");
        const data = await res.json();

        if (data.rates) {
          setRates(data.rates);
          setCurrencies(Object.keys(data.rates));
          console.log("✅ Fetched Currencies:", Object.keys(data.rates)); // Debugging
        } else {
          throw new Error("Invalid API response format");
        }
      } catch (err) {
        console.error("❌ API Fetch Error:", err);
        setError("Failed to load currency data.");
      }
      setLoading(false);
    };

    fetchRates();
  }, []);

  const convert = (amount, toCurrency) => {
    if (!rates[toCurrency]) return amount;
    return (amount * rates[toCurrency]).toFixed(2);
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates,
        currencies,
        convert,
        loading,
        error,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export default CurrencyProvider;
