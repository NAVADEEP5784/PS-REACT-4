import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import samsungPhone from "./assets/download.jpg";

function App() {
  const [qty, setQty] = useState(0);
  const price = 124000;

  const handleBuy = () => {
    if (qty <= 0) {
      toast.error("Select quantity before buying", { autoClose: 1800 });
      return;
    }
    const total = qty * price;
    toast.success(`Purchased ${qty} item(s) for ₹${total.toLocaleString()}`, {
      autoClose: 3000,
    });
    setQty(0);
  };

  return (
    <div className="app-container">
      {/* HEADER */}
      <div className="header">
        <div className="logo">SAMSUNG</div>
        <div className="nav">
          <span>Home</span>
          <span>🛒</span>
          <span>⋮</span>
        </div>
      </div>

      {/* MAIN */}
      <div className="products-grid">
        {/* LEFT CARD */}
        <div className="product-card">
          <img
            className="product-image"
            src={samsungPhone}
            alt="phone"
          />

          <div>
            <div className="product-name">
              Name: Samsung Galaxy S25 Ultra
            </div>
            <div className="product-price">
              Price: 1,24,000
            </div>

            <div className="quantity-control">
              <button
                onClick={() => setQty(qty > 0 ? qty - 1 : 0)}
              >
                −
              </button>

              <span>{qty}</span>

              <button
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="product-card details">
          <div className="card-details">
            <h3>Name: Samsung Galaxy S25 Ultra</h3>
            <p><b>Price:</b> 1,24,000</p>

            <h4>Specifications:</h4>
            <ul className="specs">
              <li>12GB RAM | 512GB ROM</li>
              <li>6.9 inch Quad HD+ Display</li>
              <li>5000 mAh Battery</li>
              <li>Snapdragon 8 Elite</li>
            </ul>
          </div>

          <div className="center">
            <p>Quantity: {qty} × 124000</p>
            <p>Total Price: ₹{(qty * price).toLocaleString()}</p>

            <button className="buy-btn" onClick={handleBuy}>Buy</button>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" theme="colored" />
    </div>
  );
}

export default App;