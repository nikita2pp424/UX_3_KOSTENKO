import React from "react";
import "./Hotspot.css";

const Hotspot = ({ top, left, width, height, onClick }) => {
  return (
    <button
      className="Hotspot"
      style={{ top, left, width, height }}
      onClick={onClick}
    />
  );
};

export default Hotspot;
