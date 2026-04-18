import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { LuArrowUpRight } from "react-icons/lu";

const Faq = () => {
  const [active, setActive] = useState(null);

  const data = [
    {
      question: "How can AI automation help my business?",
      answer: "AI automation helps reduce manual work, improve efficiency, and scale operations faster."
    },
    {
      question: "Is AI automation difficult to integrate?",
      answer: "No, modern tools make integration simple with minimal technical effort."
    },
    {
      question: "What industries can benefit from AI automation?",
      answer: "Almost all industries including healthcare, finance, e-commerce, and more."
    },
    {
      question: "Do I need technical knowledge?",
      answer: "No, many solutions are user-friendly and require little to no coding."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We provide full onboarding, setup, and ongoing support."
    }
  ];

  return (
    <section className="faq">
    
      <div className="faq-header">
        <span className="tag">FAQs</span>
        <h1>We’ve Got the Answers You’re Looking For</h1>
        <p>Quick answers to your AI automation questions.</p>
      </div>

      
      <div className="accordion">
        {data.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className="accordion-title"
              onClick={() => setActive(active === index ? null : index)}
            >
              {item.question}
              <span>{active === index ? <IoIosClose size={30} /> : <FaChevronDown />}</span>
            </div>

            {active === index && (
              <div className="accordion-content">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>

    
      <div className="cta">
        <h2>Let AI do the Work so<br/>you can Scale Faster</h2>
        <p>Book a Call Today and Start Automating</p>
        <button>Book a free call <span> <LuArrowUpRight /></span> </button>
      </div>
    </section>
  );
};

export default Faq;