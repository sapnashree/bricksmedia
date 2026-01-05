import React from "react";
import "../App.css";


const services = [
  {
    title: "Website Design",
    icon: "/images/services/web-design.png",
    desc: "Our website design services focus on creating visually stunning, user-friendly websites customised to your brand’s identity. We prioritise responsive design and seamless navigation to improve user experience",
  },
  {
    title: "Website Development",
    icon: "/images/services/web-dev.png",
    desc: "Our website development services provide powerful, scalable solutions customised to your business needs. We use the latest technologies to build secure and efficient websites",
  },
  {
    title: "SEO Services",
    icon: "/images/services/seo.png",
    desc: "Our SEO services are designed to boost your visibility, drive organic traffic, and increase search rankings. Using advanced techniques, we create customised strategies that connect you with your target audience effectively.",
  },
  {
    title: "Google Ads",
    icon: "/images/services/google-ads.png",
    desc: "Our Google Ads services help you reach your target audience effectively through strategic ad placements on Google and its partner networks.",
  },
  {
    title: "Social Media",
    icon: "/images/services/social-media.png",
    desc: "Our social media services focus on creating and managing engaging content across various platforms.",
  },
  {
    title: "Digital Marketing",
    icon: "/images/services/digital-marketing.png",
    desc: "Our digital marketing services contain a range of strategies including paid ads, content & branding.",
  },
];


const ServicesSection = () => {
  return (
    <section className="svc-section">
      <h2 className="svc-heading">Our Services</h2>

      <div className="svc-grid">
        {services.map((item, index) => (
          <div className="svc-card" key={index}>
            <div className="svc-icon-wrap">
              <div className="svc-rotating-dots"></div>
              <div className="svc-icon-circle">
                <img src={item.icon}  alt={item.title} className="svc-icon-img" />
              </div>
            </div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            {/* <button className="svc-btn">Details +</button> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
