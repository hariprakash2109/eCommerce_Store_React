import React, { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";

const Cart = ({ cartItems }) => {
  const { currency, convert } = useContext(CurrencyContext);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item, idx) => (
            <div key={idx}>
              {item.name} - {convert(item.price, currency)} {currency}
            </div>
          ))}
          <h4>Total: {convert(total, currency)} {currency}</h4>
        </>
      )}
    </div>
  );
};

export default Cart;
