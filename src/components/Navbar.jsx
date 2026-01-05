import React, { useState } from "react";
import "../App.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <img src="/images/logo.png" alt="Bricks Media Logo" className="logo" />

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu */}
      <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <li>Home</li>
        <li>About Us</li>

        <li
          className="services"
          onClick={() => setServicesOpen(!servicesOpen)}
        >
          Services
          <ul className={`dropdown ${servicesOpen ? "show" : ""}`}>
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

      {/* CTA Button */}
      <button className="quote-btn">Request a Quote</button>
    </nav>
  );
};

export default Navbar;
