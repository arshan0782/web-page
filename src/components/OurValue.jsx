import React from "react";

const OurValue = () => {

  const data = [
    {
      title: "Driving Innovation Forward",
      about: "Companies have streamlined their workflows with Xtract’s AI solutions."
    },
    {
      title: "Committed to integity & Trust",
      about: "Reducing manual work and boosting productivity through automation."
    },
    {
      title: "Empowering Business Growth",
      about: "Clients see improved efficiency within the first three months of usage."
    },
    {
      title: "Putting Customers First",
      about: "Your satisfaction is our top priority."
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
        <span className="tag">Our Values </span>
        <h1>The Values Behind Xtract</h1>
        <p>
          Xtract is a team of innovators dedicated to making AI automation
          simple and effective. We help businesses streamline workflows,
          boost efficiency, and scale with smart, AI-driven solutions.
        </p>
      </div>

      <div className="value-cards">
        {data.map((item, index) => (
          <Card key={index} title={item.title} about={item.about} />
        ))}
      </div>
    </section>
  );
};

export default OurValue;