import React from "react";

const About = () => {

  const data = [
    {
      title: "📊 150+ Businesses",
      about: "Companies have streamlined their workflows with Xtract’s AI solutions."
    },
    {
      title: "⏱️ 1M+ Hours",
      about: "Reducing manual work and boosting productivity through automation."
    },
    {
      title: "⚡ 95% Faster",
      about: "Clients see improved efficiency within the first three months of usage."
    }
  ];

  const Card = ({ title, about }) => {
    return (
      <div className="card">
        <h2>{title}</h2>
        <p>{about}</p>
      </div>
    );
  };

  return (
    <section className="about">
      <div className="about-text">
        <span className="tag">Who We Are</span>
        <h1>Who We Are</h1>
        <p>
          Xtract is a team of innovators dedicated to making AI automation
          simple and effective. We help businesses streamline workflows,
          boost efficiency, and scale with smart, AI-driven solutions.
        </p>
      </div>

      <div className="cards">
        {data.map((item, index) => (
          <Card key={index} title={item.title} about={item.about} />
        ))}
      </div>
    </section>
  );
};

export default About;