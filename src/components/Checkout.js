import React, { useContext, useState } from "react";
import { CurrencyContext } from "../context/CurrencyContext";

const Checkout = ({ cartItems }) => {
  const { currency, convert } = useContext(CurrencyContext);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handlePayment = () => {
    alert(`Payment of ${convert(total, currency)} ${currency} successful!`);
    setPaymentConfirmed(true);
  };

  return (
    <div>
      <h2>🧾 Checkout</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - {convert(item.price, currency)} {currency}
              </li>
            ))}
          </ul>
          <h4>
            Total: {convert(total, currency)} {currency}
          </h4>
          {!paymentConfirmed && (
            <button onClick={handlePayment}>Confirm Payment</button>
          )}
        </>
      )}
    </div>
  );
};

export default Checkout;
