import React from "react";
import "../App.css";

const EnquiryPopup = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <button className="popup-close" onClick={onClose}>×</button>

        {/* Left Image */}
        <div className="popup-left">
          <img
            src="/images/hero2-shape3.png" alt="media brics enquire now"  className="rocket-animate"
          />
          <h2>Design Better. Rank Higher.</h2>
        </div>

        {/* Right Form */}
        <div className="popup-right">
          <h2>Let’s Talk!</h2>

          <form>
            <input type="text" placeholder="Full Name *" />
            <input type="email" placeholder="Email Address *" />
            <input type="text" placeholder="Phone *" />
            <input type="text" placeholder="Company Name *" />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnquiryPopup;
