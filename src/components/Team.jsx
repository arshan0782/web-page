import React from "react";
import { RiLinkedinBoxLine } from "react-icons/ri";

const Team = () => {
  const data = [
    {
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      name: "Alex Carter",
      about: "Co-Founder & AI Strategist",
    },
    {
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      name: "Sophia Nguyen",
      about: "Head of Automation Engineering",
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      name: "Ryan Mitchell",
      about: "Lead Data Scientist",
    },
  ];

  const Card = ({ image, name, about }) => {
    return (
      <div className="team-card">
        <div className="img-box">
          <img src={image} alt={name} />
        </div>
        <div className="team-name">
          <h3>{name} </h3>
          <span>
           <RiLinkedinBoxLine size={20} />
          </span>
        </div>

        <p>{about}</p>
      </div>
    );
  };

  return (
    <section className="team">
      <div className="team-text">
        <span className="tag">Our Team</span>
        <h1>Meet the Minds Behind Xtract</h1>
        <p>
          We bring together technology and strategy to create smarter automation
          solutions.
        </p>
      </div>

      <div className="team-cards">
        {data.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Team;
