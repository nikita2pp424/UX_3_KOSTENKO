import React, { useState } from "react";
import Screen from "../components/Screen";
import Hotspot from "../components/Hotspot";
import { useNavigate } from "react-router-dom";

import detail1 from "../assets/screens/car_det_1.jpg";
import detail2 from "../assets/screens/car_det_2.jpg";

import "./Detail.css";

const Detail = () => {
  const navigate = useNavigate();
  const screens = [detail1, detail2];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % screens.length);
  };

  return (
    <div className="DetailWrapper">
      {/* Отображаем текущее фото */}
      <div className="ScreenContainer">
        <Screen src={screens[currentIndex]} />

        {/* Hotspot для переключения фото */}
        <Hotspot
          top="420px"
          left="180px"
          width="40px"
          height="50px"
          onClick={handleNext}
        />
        <Hotspot
  top="950px"
  left="160px"
  width="70px"
  height="70px"
  onClick={() => navigate("/")}
/>
<Hotspot
  top="950px"
  left="300px"
  width="70px"
  height="70px"
  onClick={() => navigate("/garage")}
/>
<Hotspot
  top="950px"
  left="430px"
  width="70px"
  height="70px"
  onClick={() => navigate("/sell")}
/>
<Hotspot
  top="950px"
  left="550px"
  width="70px"
  height="70px"
  onClick={() => navigate("/settings")}
/>
      </div>
    </div>
  );
};

export default Detail;
