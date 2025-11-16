import React, { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";
const CurrencySelector = () => {
  const { currency, setCurrency, currencies, loading, error } = useContext(CurrencyContext);

  if (loading) {
    return <p>Loading currencies...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>❌ {error}</p>;
  }

  if (currencies.length === 0) {
    return <p>⚠️ No currencies available. Try refreshing.</p>;
  }

  return (
    <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
      {currencies.map((code) => (
        <option key={code} value={code}>
          {code}
        </option>
      ))}
    </select>
  );
};

export default CurrencySelector;
