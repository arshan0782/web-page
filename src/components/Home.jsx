import React from "react";
import { LuArrowUpRight } from "react-icons/lu";
const Home = () => {
  return (
    <div className="home">
      <span className="glow big"></span>
      <span className="glow small"></span>

      <span className="home-tag">New</span>

      <h1>
        Intelligent Automation for <br />
        Modern Businesses.
      </h1>

      <p>Xtract brings AI automation to your fingertips & streamline tasks.</p>

      <div className="buttons">
        <button className="btn1">
          Get in touch <LuArrowUpRight />
        </button>
        <button className="btn2">View services</button>
      </div>
    </div>
  );
};

export default Home;
