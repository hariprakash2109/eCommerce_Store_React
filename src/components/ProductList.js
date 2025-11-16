import React, { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";

const products = [
  {
    id: 1,
    name: "T-Shirt",
    price: 200,
    image: "https://assets.ajio.com/medias/sys_master/root/20220105/xtkI/61d4aab3f997dd6623112168/-473Wx593H-469098371-black-MODEL.jpg", // Replace with your own image URL
  },
  {
    id: 2,
    name: "Jeans",
    price: 500,
    image: "https://m.media-amazon.com/images/I/71LVFcPbdQL._AC_UY1100_.jpg",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 7095,
    image: "https://img.tatacliq.com/images/i22//437Wx649H/MP000000025281153_437Wx649H_202502060502191.jpeg",
  },
  {
    id: 1,
    name: "T-Shirt",
    price: 200,
    image: "https://assets.ajio.com/medias/sys_master/root/20220105/xtkI/61d4aab3f997dd6623112168/-473Wx593H-469098371-black-MODEL.jpg", // Replace with your own image URL
  },
  {
    id: 2,
    name: "Jeans",
    price: 500,
    image: "https://m.media-amazon.com/images/I/71LVFcPbdQL._AC_UY1100_.jpg",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 7095,
    image: "https://img.tatacliq.com/images/i22//437Wx649H/MP000000025281153_437Wx649H_202502060502191.jpeg",
  },
];

const ProductList = ({ addToCart, showCheckout}) => {
  const { currency, convert, loading } = useContext(CurrencyContext);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="product-list">
    <h2>Products</h2>
    <div className="product-grid">
      {products.map((item) => (
        <div key={item.id} className="product">
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "100px", height: "100px", marginBottom: "10px", borderRadius: "8px" }}
          />
          <h4>{item.name}</h4>
          <p>Price: {convert(item.price, currency)} {currency}</p>
          <button onClick={() => addToCart(item)} disabled={showCheckout}
              style={{ opacity: showCheckout ? 0.5 : 1 }}>Add to Cart</button>
        </div>
      ))}
    </div>
  </div>
  
  );
};

export default ProductList;
