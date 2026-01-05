import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
// import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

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
      <Swiper modules={[Autoplay]} autoplay={{ delay: 5000, disableOnInteraction: false }} speed={1000} loop effect="fade" fadeEffect={{ crossFade: true }} allowTouchMove={false} simulateTouch={false} className="hero-swiper" >
           <SwiperSlide>
             <div  className="hero-slide zoom-only"  style={{ backgroundImage: "url(/images/banner-1.png)" }}  />
           </SwiperSlide>

            <SwiperSlide>
               <div className="hero-slide zoom-only" style={{ backgroundImage: "url(/images/banner-2.png)" }}  />
            </SwiperSlide>
      </Swiper>

      <div className="hero-overlay">
        <h1>
          {typedStatic}
          <br />
          <span className="typing-word">{typedWord}</span>
          <span className="cursor">|</span>
        </h1>

        <p className="details-bricks">
          We help brands stand out online by driving organic traffic and meaningful engagement.<br />Our web development, SEO, and digital marketing solutions are designed to boost visibility and leads.
        </p>

        <button className="hero-cta">Get A Quote</button>
      </div>
    </section>
  );
};

export default HeroSection;
