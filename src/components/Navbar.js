import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <img src="/images/logo.png" alt="Bricks Media Logo" className="logo" />
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
      <div className={`fullscreen-menu ${menuOpen ? "open" : ""}`}>
        {/* <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button> */}
         {menuOpen && (
           <button
               className="close-btn"
               onClick={() => setMenuOpen(false)}
             >
              ✕
             </button>
           )}
        {menuOpen && (
          <ul className="menu-items">
            <li>Home</li>
            <li>About Us</li>
            <li className="services">
              Services
              <ul className="dropdown">
                <li>SEO</li>
                <li>Digital Marketing</li>
                <li>Website Designing</li>
                <li>Website Development</li>
                <li>Google Ads</li>
                <li>Social Media</li>
              </ul>
            </li>
            <li>Contact Us</li>
            <li>Hiring</li>
          </ul>
        )}
      </div>
    </>
  );
};

export default Navbar;
