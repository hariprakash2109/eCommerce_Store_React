import React, { useState } from "react";
import CurrencyProvider from "./context/CurrencyContext";
import CurrencySelector from "./components/CurrencySelector";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import './App.css'; // Import global styles

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  return (
    <CurrencyProvider>
      <div className="container">
        <h1>🛍️ My eCommerce Store</h1>

        <div className="currency-select">
          <strong>Select Currency: </strong>
          <CurrencySelector />
        </div>

        {/* Product List */}
        <ProductList addToCart={addToCart} showCheckout={showCheckout} />


        {/* Cart or Checkout */}
        <div style={{ marginTop: "30px" }}>
          <button onClick={() => setShowCheckout(!showCheckout)}>
            {showCheckout ? "⬅ Back to Cart" : "Proceed to Checkout ➡"}
          </button>

          {showCheckout ? (
            <Checkout cartItems={cartItems} />
          ) : (
            <Cart cartItems={cartItems} />
          )}
        </div>
      </div>
    </CurrencyProvider>
  );
};

export default App;
