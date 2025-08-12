import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleBulb = () => {
    setIsOn(prev => !prev);
  };

  return (
    <div className={isOn ? "app bulb-on" : "app bulb-off"}>
      <img
        src={isOn ? "/bulb-on.png" : "/bulb-off.png"}
        alt="Bulb"
        className="bulb-image"
      />
      <div className="button-container">
        <button onClick={toggleBulb} className="btn toggle-btn">
          {isOn ? "Turn OFF" : "Turn ON"}
        </button>
      </div>
    </div>
  );
};

export default App;
