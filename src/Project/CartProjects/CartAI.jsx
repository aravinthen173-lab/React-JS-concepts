import React, { useState } from "react";
import { FaTrash, FaShareAlt, FaCheck } from "react-icons/fa";
import "./App.css";
import noiseImg from "./noise.jpg";



function CartAI() {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: 'Noise Halo Plus 1.46" Super AMOLED Display Elite Smart Watch, Bluetooth Calling, Stainless Steel Build, Always on Display, Upto 7 Days',
      price: 3499,
      originalPrice: 8999,
      discount: "61% off",
      deal: "Limited time deal",
      stock: "In stock",
      shipping: "Eligible for FREE Shipping",
      fulfilled: true,
      gift: "This will be a gift",
      color: "Elite Black",
      style: "Metal Strap",
      quantity: 1,
      image: noiseImg
    }
  ]);

  const [isGift, setIsGift] = useState(false);

  // Update quantity
  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  // Delete item
  const deleteItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

   const [emiOpen, setEmiOpen] = useState(false);

  // Calculate subtotal and item count
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Left Side - Cart */}
      <div className="cart">
        <h2>Shopping Cart</h2>
        <hr />
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} className="item-image" />

            <div className="item-details">
              <h4>{item.name}</h4>
              <p className="stock">{item.stock}</p>
              <p className="shipping">{item.shipping}</p>
              {item.fulfilled && <span className="fulfilled">✔ Fulfilled</span>}
              <div>
                <input type="checkbox" /> <span>{item.gift} Learn more</span>
              </div>
              <p style={{padding:0,margin:0}}>Colour: <b>{item.color}</b></p>
              <p style={{padding:0,margin:0}}>Style Name: <b>{item.style}</b></p>

              <div className="controls">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>

              <span className="actions">
  <a
    href="#"
    className="link-btn"
    onClick={e => { e.preventDefault(); deleteItem(item.id); }}
  >
     Delete
  </a>
  <a href="#" className="link-btn" onClick={e => e.preventDefault()}>
    Save for later
  </a>
  <a href="#" className="link-btn" onClick={e => e.preventDefault()}>
    See more like this
  </a>
  <a href="#" className="link-btn" onClick={e => e.preventDefault()}>
   Share
  </a>
</span>
              </div>
            </div>

            <div className="item-price">
              <span className="discount-box">{item.discount}</span>
              <p className="deal">{item.deal}</p>
              <h3 className="price">₹{item.price}</h3>
              <p className="original-price">M.R.P.: <s>₹{item.originalPrice}</s></p>
            </div>
          </div>
        ))}
      </div>

      {/* Right Side - Summary */}
      <div className="summary">
        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-bar"></div>
          <span className="price">₹499</span>
        </div>

        {/* Free Delivery Info */}
        <p className="delivery-text">
          <FaCheck className="tick-icon" /> Your order is eligible for{" "}
          <span className="blue-link">FREE Delivery</span>. <br />
          Choose <span className="blue-link">FREE Delivery</span> option at checkout.
        </p>

        {/* Subtotal */}
        <h4>
          Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""}):{" "}
          <span className="price">₹{total}</span>
        </h4>

        {/* Gift Checkbox */}
        <label className="gift-checkbox">
          <input
            type="checkbox"
            checked={isGift}
            onChange={(e) => setIsGift(e.target.checked)}
          />
          This order contains a gift
        </label>

        {/* Proceed Button */}
        <button className="buy-btn">Proceed to Buy</button>

        {/* EMI Section */}
        <div className="emi-accordion">
          <div
            className="emi-box"
            style={{ cursor: "pointer", display: "flex", alignItems: "center", userSelect: "none" }}
            onClick={() => setEmiOpen((prev) => !prev)}
            tabIndex={0}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setEmiOpen(prev => !prev); }}
            aria-expanded={emiOpen}
            aria-controls="emi-content"
             >
            <p style={{ margin: 0, fontWeight: 500 }}>EMI Available</p>
            <span
              className="dropdown-arrow"
              style={{
                marginLeft: 8,
                transition: "transform 0.2s",
                transform: emiOpen ? "rotate(180deg)" : "rotate(0deg)"
              }}
            >⌄</span>
          </div>
          {emiOpen && (
            <div
              id="emi-content"
              style={{
                background: "#f7fafa",
                border: "1px solid #e3e6e6",
                borderRadius: "0 0 6px 6px",
                 padding: "10px 16px",
                marginTop: "-2px",
                fontSize: "14px",
                color: "#111"
              }}
            >
              Pay using EMI on select credit cards. Not available for Gold, Jewelry, or Gift Cards.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartAI;