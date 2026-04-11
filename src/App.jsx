import React from "react";
import { Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";
import Home from "./Pages/Home";
import ProductDetail from "./Pages/ProductDetail";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Basket from "./Pages/Basket";

const App = () => {
  return (
    <>
      <Toaster position="bottom-center" />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/basket" element={<Basket />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
