import React from "react";
import { Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";
import ProductDetail from "./Pages/ProductDetail";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ForgotPassword from "./Pages/ForgotPassword";
import Basket from "./Pages/Basket";
import Products from "./Pages/Products";

const App = () => {
  return (
    <>
      <Toaster position="bottom-center" />
      <Header />
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/basket" element={<Basket />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
