import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";

const words = ["Meta Ads", "Leads", "Visibility", "SEO"];

const HeroSection = () => {
  const staticText = "Bricks Media, We Help You Get Organic Traffic";
  const [typedStatic, setTypedStatic] = useState("");
  const [typedWord, setTypedWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isStaticDone, setIsStaticDone] = useState(false);
  useEffect(() => {
    if (typedStatic.length < staticText.length) {
      const timeout = setTimeout(() => {
        setTypedStatic(staticText.slice(0, typedStatic.length + 1));
      }, 60);
      return () => clearTimeout(timeout);
    } else {
      setIsStaticDone(true);
    }
  }, [typedStatic]);

  // 🔹 Loop typing animation for words
  useEffect(() => {
    if (!isStaticDone) return;

    const currentWord = words[wordIndex];

    if (charIndex < currentWord.length) {
      const timeout = setTimeout(() => {
        setTypedWord(currentWord.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setTypedWord("");
        setWordIndex((wordIndex + 1) % words.length);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, wordIndex, isStaticDone]);

  return (
    <section className="hero-section">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation
        loop
        className="hero-swiper"
      >
        <SwiperSlide>
          <div
            className="hero-slide image-slide"
            style={{
              backgroundImage:
                "url(https://bricksdigitalmedia.com/wp-content/uploads/2025/04/ui-ux-representations-with-laptop_23-2150201871.png)",
            }}
          />
        </SwiperSlide>

        <SwiperSlide>
          <div className="hero-slide video-slide">
            <video
              src="https://bricksdigitalmedia.com/wp-content/uploads/2024/11/1109268_1080p_Animation_1920x1080.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="hero-slide image-slide"
            style={{
              backgroundImage:
                "url(https://bricksdigitalmedia.com/wp-content/uploads/2025/04/omni.png)",
            }}
          />
        </SwiperSlide>
      </Swiper>
      <div className="hero-overlay">
        <h1>
          {typedStatic}
          <br />
          <span className="typing-word">{typedWord}</span>
          <span className="cursor">|</span>
        </h1>

        <button className="hero-cta">Get A Quote</button>
      </div>
    </section>
  );
};

export default HeroSection;
