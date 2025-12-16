import React, { useState } from "react";
import Screen from "../components/Screen";
import Hotspot from "../components/Hotspot";
import { useNavigate } from "react-router-dom";
import filterImage1 from "../assets/screens/settings_1.jpg";
import filterImage2 from "../assets/screens/settings_2.jpg";
import filterImage3 from "../assets/screens/settings_3.jpg";

const Filter = () => {
  const [currentImage, setCurrentImage] = useState(filterImage1);
  const navigate = useNavigate();

  return (
    <Screen src={currentImage}>
      {/* Первая кнопка меняет картинку на filterImage2 */}
      <Hotspot
        top="310px"
        left="380px"
        width="70px"
        height="70px"
        onClick={() =>
          setCurrentImage(prev => (prev === filterImage1 ? filterImage2 : filterImage1))
        }
      />

      {/* Вторая кнопка: переключает между filterImage1 -> filterImage2 -> filterImage3 -> назад */}
      <Hotspot
        top="500px"
        left="200px"
        width="100px"
        height="50px"
        onClick={() => {
          setCurrentImage(prev => {
            if (prev === filterImage1) return filterImage2;
            if (prev === filterImage2) return filterImage3;
            return filterImage1;
          });
        }}
      />

      
      <Hotspot
  top="950px"
  left="40px"
  width="70px"
  height="70px"
  onClick={() => navigate("/")}
/>
<Hotspot
  top="950px"
  left="150px"
  width="70px"
  height="70px"
  onClick={() => navigate("/garage")}
/>
<Hotspot
  top="950px"
  left="280px"
  width="70px"
  height="70px"
  onClick={() => navigate("/sell")}
/>
<Hotspot
  top="950px"
  left="400px"
  width="70px"
  height="70px"
  onClick={() => navigate("/settings")}
/>
    </Screen>
  );
};

export default Filter;
