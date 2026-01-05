import React, { useEffect, useState } from "react";
import HeroSection from "../sections/HeroSection";
import EnquiryPopup from "../components/EnquiryPopup";
import StatsSection from "../sections/StatsSection";
import ResultsSection from "../sections/ResultSection";
import ServicesSection from "../sections/ServicesSection";

const Home = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showEnquiryBtn, setShowEnquiryBtn] = useState(false);

  useEffect(() => {
    const popupClosed = localStorage.getItem("popupClosed");

    if (!popupClosed) {
      setShowPopup(true);
    } else {
      setShowEnquiryBtn(true);
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    setShowEnquiryBtn(true);
    localStorage.setItem("popupClosed", "true");
  };

  return (
    <>
      <EnquiryPopup show={showPopup} onClose={closePopup} />
      {showEnquiryBtn && (
        <button
          className="enquiry-btn"
          onClick={() => setShowPopup(true)}
        >
          Enquire Now
        </button>
      )}

      <HeroSection />
      <StatsSection />
      <ResultsSection />
      < ServicesSection/>
    </>
  );
};

export default Home;
