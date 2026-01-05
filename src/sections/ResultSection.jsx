import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const ResultsSection = () => {
  return (
    <section className="bm-results-section">
      <h2 className="bm-results-heading">
        Proven Results that Drive Your Growth Forward
      </h2>

      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        navigation
        loop
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          992: { slidesPerView: 2 },
        }}
        className="bm-results-swiper"
      >
        {/* CARD 1 */}
        <SwiperSlide>
          <div className="bm-result-card violet">
            <div className="bm-card-header">
              <h3>Sweet Violet Spa</h3>
              <span className="bm-flag">🇦🇪</span>
            </div>

            <p className="bm-card-desc">
              Dubai case study gained <strong>1.2M impressions</strong>, 
              <strong> 25K clicks</strong>, and ranked for over 
              <span className="bm-highlight"> 50 keywords</span>.
            </p>

            <h4 className="bm-project">
             <strong>  PROJECT: </strong> <a href="/" target="_blank">www.sweetvioletspa.ae</a>
            </h4>

            <h4 className="bm-results-title">RESULTS</h4>

            <table className="bm-results-table">
              <thead>
                <tr>
                  <th>Keywords</th>
                  <th>Ranking</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Home Massage in Dubai</td><td>1</td></tr>
                <tr><td>Dubai massage at home</td><td>3</td></tr>
                <tr><td>Home Services Salon in Dubai</td><td>4</td></tr>
                <tr><td>Pregnancy Massage Dubai</td><td>7</td></tr>
              </tbody>
            </table>

            <div className="bm-stats-row">
              <div>25.1K<br /><span>Clicks</span></div>
              <div>1.2M<br /><span>Impressions</span></div>
              <div>2.1%<br /><span>CTR</span></div>
              <div>22.5<br /><span>Avg Pos</span></div>
            </div>
          </div>
        </SwiperSlide>

        {/* CARD 2 */}
        <SwiperSlide>
          <div className="bm-result-card purple">
            <div className="bm-card-header">
              <h3>Arrowhead</h3>
              <span className="bm-flag">🇮🇳</span>
            </div>

            <p className="bm-card-desc">
              India case study gained <strong>53.5K impressions</strong> and
              ranked <span className="bm-highlight">50+ keywords</span>.
            </p>

            <h4 className="bm-project">
              PROJECT: <a href="/">www.arrowheadco.net</a>
            </h4>

            <h4 className="bm-results-title">RESULTS</h4>

            <table className="bm-results-table">
                 <thead>
                <tr>
                  <th>Keywords</th>
                  <th>Ranking</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Value stream mapping India</td><td>1</td></tr>
                <tr><td>Value stream mapping Mumbai</td><td>3</td></tr>
                <tr><td>QC Consultants India</td><td>3</td></tr>
                <tr><td>Kaizen Consultant Mumbai</td><td>7</td></tr>
              </tbody>
            </table>

            <div className="bm-stats-row">
              <div>206<br /><span>Clicks</span></div>
              <div>53.4K<br /><span>Impressions</span></div>
              <div>0.4%<br /><span>CTR</span></div>
              <div>47.9<br /><span>Avg Pos</span></div>
            </div>
          </div>
        </SwiperSlide>

{/* CARD 3 */}
<SwiperSlide>
  <div className="bm-result-card violet">
    <div className="bm-card-header">
      <h3>Sanj Wedding Planners</h3>
      <span className="bm-flag">🇮🇳</span>
    </div>

    <p className="bm-card-desc">
      India case study gained <strong>29.9k impressions</strong> and 
      <strong> 384 clicks</strong> and ranked 
      <span className="bm-highlight"> 50+ keywords</span>, representing a significant improvement.
    </p>

    <h4 className="bm-project">
      <strong>PROJECT:</strong>{" "}
      <a href="https://www.sanj.co.in" target="_blank" rel="noreferrer">
        www.sanj.co.in
      </a>
    </h4>

    <h4 className="bm-results-title">RESULTS</h4>

    <table className="bm-results-table">
      <thead>
        <tr>
          <th>Keywords</th>
          <th>Ranking</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Wedding Planners in Pench</td><td>1</td></tr>
        <tr><td>Wedding Planner in Mumbai</td><td>3</td></tr>
        <tr><td>Wedding planning companies in Mumbai</td><td>5</td></tr>
        <tr><td>Wedding event management in Mumbai</td><td>5</td></tr>
      </tbody>
    </table>

    <div className="bm-stats-row">
      <div>384<br /><span>Clicks</span></div>
      <div>29.9K<br /><span>Impressions</span></div>
      <div>1.3%<br /><span>CTR</span></div>
      <div>25.6<br /><span>Avg Pos</span></div>
    </div>
  </div>
</SwiperSlide>
{/* CARD 4 */}
<SwiperSlide>
  <div className="bm-result-card purple">
    <div className="bm-card-header">
      <h3>e-Drishyam</h3>
      <span className="bm-flag">🇮🇳</span>
    </div>

    <p className="bm-card-desc">
      India case study gained <strong>83.1k impressions</strong> and 
      <strong> 1.89k clicks</strong> and ranked 
      <span className="bm-highlight"> 50+ keywords</span>, representing a significant improvement.
    </p>

    <h4 className="bm-project">
      <strong>PROJECT:</strong>{" "}
      <a href="https://www.edrishyam.com" target="_blank" rel="noreferrer">
        www.edrishyam.com
      </a>
    </h4>

    <h4 className="bm-results-title">RESULTS</h4>

    <table className="bm-results-table">
      <thead>
        <tr>
          <th>Keywords</th>
          <th>Ranking</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>film making courses in thane</td><td>1</td></tr>
        <tr><td>digital film making course in thane</td><td>1</td></tr>
        <tr><td>vfx course in thane</td><td>1</td></tr>
        <tr><td>Script Writing course in thane</td><td>2</td></tr>
      </tbody>
    </table>

    <div className="bm-stats-row">
      <div>1.89K<br /><span>Clicks</span></div>
      <div>83.1K<br /><span>Impressions</span></div>
      <div>2.3%<br /><span>CTR</span></div>
      <div>31.1<br /><span>Avg Pos</span></div>
    </div>
  </div>
</SwiperSlide>
{/* CARD 5 */}
<SwiperSlide>
  <div className="bm-result-card violet">
    <div className="bm-card-header">
      <h3>Visol India</h3>
      <span className="bm-flag">🇮🇳</span>
    </div>

    <p className="bm-card-desc">
      India case study gained <strong>268k impressions</strong> and 
      <strong> 4.89k clicks</strong> and ranked 
      <span className="bm-highlight"> 50+ keywords</span>, representing a significant improvement.
    </p>

    <h4 className="bm-project">
      <strong>PROJECT:</strong>{" "}
      <a href="https://www.visolindia.com" target="_blank" rel="noreferrer">
        www.visolindia.com
      </a>
    </h4>

    <h4 className="bm-results-title">RESULTS</h4>

    <table className="bm-results-table">
      <thead>
        <tr>
          <th>Keywords</th>
          <th>Ranking</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Solar Panel Repair & Services in India</td><td>4</td></tr>
        <tr><td>Solar panels for commercial in Mumbai</td><td>4</td></tr>
        <tr><td>Solar panel for factory in Mumbai</td><td>7</td></tr>
        <tr><td>best solar panel company in Mumbai</td><td>8</td></tr>
      </tbody>
    </table>

    <div className="bm-stats-row">
      <div>4.89K<br /><span>Clicks</span></div>
      <div>268K<br /><span>Impressions</span></div>
      <div>1.8%<br /><span>CTR</span></div>
      <div>29.3<br /><span>Avg Pos</span></div>
    </div>
  </div>
</SwiperSlide>
{/* CARD 6 */}
<SwiperSlide>
  <div className="bm-result-card purple">
    <div className="bm-card-header">
      <h3>Ekta Group</h3>
      <span className="bm-flag">🇮🇳</span>
    </div>

    <p className="bm-card-desc">
      India case study gained <strong>80.7k impressions</strong> and 
      <strong> 1.36k clicks</strong> and ranked 
      <span className="bm-highlight"> 50+ keywords</span>, representing a significant improvement.
    </p>

    <h4 className="bm-project">
      <strong>PROJECT:</strong>{" "}
      <a href="https://www.ektagroupofco.com" target="_blank" rel="noreferrer">
        www.ektagroupofco.com
      </a>
    </h4>

    <h4 className="bm-results-title">RESULTS</h4>

    <table className="bm-results-table">
      <thead>
        <tr>
          <th>Keywords</th>
          <th>Ranking</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>security guard services in Thane</td><td>3</td></tr>
        <tr><td>Best security company in Thane</td><td>5</td></tr>
        <tr><td>Security agency in Thane</td><td>5</td></tr>
        <tr><td>Residential security services in Thane</td><td>7</td></tr>
      </tbody>
    </table>

    <div className="bm-stats-row">
      <div>1.36K<br /><span>Clicks</span></div>
      <div>80.7K<br /><span>Impressions</span></div>
      <div>1.7%<br /><span>CTR</span></div>
      <div>19.2<br /><span>Avg Pos</span></div>
    </div>
  </div>
</SwiperSlide>


        
      </Swiper>
    </section>
  );
};

export default ResultsSection;
