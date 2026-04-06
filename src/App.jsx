import React from "react";
import { Routes, Route } from "react-router";
import Home from "./Pages/Home";
import ProductDetail from "./Pages/ProductDetail";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:id" element={<ProductDetail />} />
    </Routes>
  );
};

export default App;
