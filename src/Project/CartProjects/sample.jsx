
import React from 'react';
import './NavBar.css';

const NavBar = () => {
  return (
    <div className="amazon-navbar">
      {/* Top Navigation */}
      <div className="top-nav">
        <img
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon Logo"
          className="amazon-logo"
        />

        <div className="location">
          <span className="location-line1">Delivering to Chennai 600002</span>
          <span className="location-line2">Update location</span>
        </div>

        <div className="search-bar">
          <select className="search-dropdown">
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
          </select>
          <input type="text" placeholder="Search Amazon.in" />
          <button className="search-btn">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/55/Magnifying_glass_icon.svg"
              alt="Search"
              className="search-icon"
            />
          </button>
        </div>

        <img
          src="https://flagcdn.com/w40/in.png"
          alt="India Flag"
          className="india-flag"
        />

        <div className="nav-item">
          <span>Hello, Sign in</span>
          <strong>Account & Lists</strong>
        </div>

        <div className="nav-item">
          <span>Returns</span>
          <strong>& Orders</strong>
        </div>

        <div className="nav-item cart1">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
            alt="Cart"
            className="cart-icon"
          />
          <strong>Cart</strong>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="nav-links">
          <a href="#">All</a>
          <a href="#">Fresh</a>
          <a href="#">MX Player</a>
          <a href="#">Sell</a>
          <a href="#">Bestsellers</a>
          <a href="#">Today's Deals</a>
          <a href="#">Mobiles</a>
          <a href="#">Prime</a>
          <a href="#">Customer Service</a>
          <a href="#">Electronics</a>
          <a href="#">Fashion</a>
        </div>
        <div className="promo-banner">
          <span>HARI HARA VEERAMALLU PART-1 SWORD vs SPIRIT</span>
          <a href="#">Join Prime Lite at ₹67/month*</a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
