import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Search from "./pages/Search";
import Filter from "./pages/Filter";
import Garage from "./pages/Garage";
import Sell from "./pages/Sell";
import Settings from "./pages/Settings";
import Detail from "./pages/Detail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/details" element={<Detail />} />
        <Route path="/" element={<Index />} />         {/* главный экран */}
        <Route path="/search" element={<Search />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/home" element={<Index />} />    {/* /home ведёт на главный экран */}
      </Routes>
    </Router>
  );
}

export default App;
