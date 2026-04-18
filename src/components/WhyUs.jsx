import React from "react";
import { LuCheck, LuX } from "react-icons/lu";


const WhyUs = () => {

  const data = [
    {
      title: "Manual Work",
      points: [
        "Prone to Human Errors",
        "Limited by Work Hours",
        "High Labor Costs & Overhead",
        "Slow & Time-Consuming Tasks",
        "Disconnected & Repetitive Work",
        "Inconsistent Output"
      ],
      type: "bad"
    },
    {
      title: "Xtract AI Automation",
      points: [
        "Smart, AI-Driven Decisions",
        "24/7 Automated Workflows",
        "Scalable & Cost-Effective",
        "Instant Data Processing",
        "Seamless System Integration",
        "Consistent & Reliable Output"
      ],
      type: "good"
    }
  ];

  const Card = ({ title, points, type }) => {
    return (
      <div className={`box ${type}`}>
        <h3>{title}</h3>

        <ul>
          {points.map((item, i) => (
            <li key={i}>
              {type === "good" ? <LuCheck /> : <LuX />}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <section className="why-us">
      <div className="why-us-text">
        <span className="tag">Why Us</span>
        <h1>What makes us stand out in the industry</h1>
        <p>
          Discover how our innovative strategies, data-driven approach, and
          commitment to results set us apart from the competition.
        </p>
      </div>

      <div className="why-us-cards">
        {data.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default WhyUs;