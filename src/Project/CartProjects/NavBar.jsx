import React, { useState } from 'react';
import './NavBar.css';

const countries = [
  { code: "IN", name: "India", flag: "https://flagcdn.com/w40/in.png", lang: "EN" },
  { code: "US", name: "United States", flag: "https://flagcdn.com/w40/us.png", lang: "EN" },
  { code: "DE", name: "Germany", flag: "https://flagcdn.com/w40/de.png", lang: "DE" },
  { code: "FR", name: "France", flag: "https://flagcdn.com/w40/fr.png", lang: "FR" },
  { code: "JP", name: "Japan", flag: "https://flagcdn.com/w40/jp.png", lang: "JA" },
];

const NavBar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showCountry, setShowCountry] = useState(false);
  const [selected, setSelected] = useState(countries[0]);

  return (
    <div className="amazon-navbar">
      {/* Top Navigation */}
      <div className="top-nav">
        <div className='logo'>
        
        <img
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon Logo"
          className="amazon-logo"
        />
        </div>

        <div className="location">
          <span className="location-icon">
            {/* SVG location icon */}
            <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </span>
          <div className="location-text">
            <span className="location-line1">Delivering to chennai 600002</span>
            <span className="location-line2">Update location</span>
          </div>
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
         <div
          className="country"
          tabIndex={0}
          onClick={() => setShowCountry((prev) => !prev)}
          onBlur={() => setShowCountry(false)}
        >
          <img
            src={selected.flag}
            alt={selected.name + " Flag"}
            className="india-flag"
          />
          <span><strong>{selected.lang}</strong></span>
          <span className="country-arrow">&#9662;</span>
          {showCountry && (
            <div className="country-dropdown">
              {countries.map((c) => (
                <div
                  key={c.code}
                  className="country-option"
                  onClick={() => {
                    setSelected(c);
                    setShowCountry(false);
                  }}
                ><img src={c.flag} alt={c.name + " Flag"} className="india-flag" />
                  <span>{c.name} ({c.lang})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="nav-item">
          <span className='location-line1'>Hello, Sign in</span><br></br>
          <strong className='location-line2'>Account & Lists</strong>
        </div>

        <div className="nav-item">
          <span className='location-line1'>Returns</span><br></br>
          <strong className='location-line2'>& Orders</strong>
        </div>

        <div className="nav-item cart1">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
            alt="Cart"
            className="cart-icon"
            style={{ filter: "brightness(0) invert(1)" }} // Makes the cart icon white
          />
          <strong className='location-line2'>Cart</strong>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className={`nav-links ${showMenu ? "show" : ""}`}>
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
        <button
          className="menu-btn"
          onClick={() => setShowMenu((prev) => !prev)}
        >
          <span className="menu-icon">&#9776;</span>
        </button>
        <div className="promo-banner">
          <span>HARI HARA VEERAMALLU PART-1 SWORD vs SPIRIT</span>
          <a href="#">Join Prime Lite at ₹67/month*</a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;