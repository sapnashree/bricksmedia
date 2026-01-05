import React, { useEffect, useRef, useState } from "react";
import "../App.css";

const statsData = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 50, suffix: "+", label: "Case Studies" },
  { value: 10, suffix: "K+", label: "Keywords Ranked" },
  { value: 100, suffix: "+", label: "Reviews" },
  { value: 1, suffix: "Lac+", label: "Leads Generated" },
];

const StatsSection = () => {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      {statsData.map((item, index) => (
        <StatCard key={index} {...item} start={startCount} />
      ))}
    </section>
  );
};

const StatCard = ({ value, suffix, label, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const increment = Math.ceil(value / 60);

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        current = value;
        clearInterval(timer);
      }
      setCount(current);
    }, 30);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="stat-card">
      <h2>
        {count}
        {suffix}
      </h2>
      <p>{label}</p>
    </div>
  );
};

export default StatsSection;
