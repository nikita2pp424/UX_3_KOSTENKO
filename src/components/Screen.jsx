import React from "react";
import "./Screen.css";

const Screen = ({ src, children }) => {
  return (
    <div className="ScreenWrapper">
      <img src={src} alt="Прототип" />
      {children}
    </div>
  );
};

export default Screen;
