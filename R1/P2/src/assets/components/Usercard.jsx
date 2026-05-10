import React from "react";
import "./Usercard.css";

const Usercard = (probs) => {
  return (
    <div className="cl" style={probs.style}>
      <p id="user-name">{probs.name}</p>
      <img id="user-img" src={probs.image} alt="" />
      <p id="desc">Age: {probs.age}</p>
    </div>
  );
};

export default Usercard;
