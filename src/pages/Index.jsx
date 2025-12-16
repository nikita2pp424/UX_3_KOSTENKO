import React from "react";
import { useNavigate } from "react-router-dom";
import Screen from "../components/Screen";
import Hotspot from "../components/Hotspot";
import homeImage from "../assets/screens/home_1.jpg";

const Index = () => {
  const navigate = useNavigate(); // хук для перехода

  return (
    <Screen src={homeImage}>
      <Hotspot
  top="50px"
  left="50px"
  width="300px"
  height="50px"
  onClick={() => navigate("/search")}
/>
<Hotspot
  top="50px"
  left="400px"
  width="80px"
  height="60px"
  onClick={() => navigate("/filter")}
/>
<Hotspot
  top="150px"
  left="30px"
  width="450px"
  height="340px"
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

export default Index;
