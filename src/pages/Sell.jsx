import React from "react";
import Screen from "../components/Screen";
import Hotspot from "../components/Hotspot";
import sell1 from "../assets/screens/sell_1.jpg";
import sell2 from "../assets/screens/sell_2.jpg";
import sell3 from "../assets/screens/sell_3.jpg";
import sell4 from "../assets/screens/sell_4.jpg";
import { useNavigate } from "react-router-dom";
import "./Sell.css";

const Sell = () => {
  const navigate = useNavigate();

  return (
    <div className="SellWrapper">
      {[sell1, sell2, sell3, sell4].map((img, idx) => (
        <Screen key={idx} src={img}>
          {/* пример кнопки "назад" */}
          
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
      ))}
    </div>
  );
};

export default Sell;
