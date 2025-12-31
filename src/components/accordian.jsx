import React, { useState } from "react";
import "../assets/css/accordian.scss";

const Accordian = ({ id, title, description }) => {
  const [toggle, setToggle] = useState({
    toggleid: "",
    open: false,
  });

  // const data = faqData;

  const handleToggle = () => {
    setToggle({ toggleid: id, open: !toggle.open });
  };

  return (
    <div className="accordian">
      <button className="accordian-btn" onClick={() => handleToggle()}>
        <p className="faq-title">{title}</p>
        <span>{toggle.toggleid === id && toggle.open ? "-" : "+"}</span>
      </button>
      {toggle.open ? (
        <div className="faq-description" id={id}>
          <p>{description}</p>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Accordian;
