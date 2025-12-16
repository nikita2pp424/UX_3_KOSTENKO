import React from "react";
import Screen from "../components/Screen";
import Hotspot from "../components/Hotspot";
import filterImage from "../assets/screens/garaz_1.jpg";
import { useNavigate } from "react-router-dom";

const Filter = () => {
  const navigate = useNavigate();

  return (
    <Screen src={filterImage}>
      <Hotspot
  top="200px"
  left="30px"
  width="450px"
  height="350px"
  onClick={() => navigate("/details")}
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
