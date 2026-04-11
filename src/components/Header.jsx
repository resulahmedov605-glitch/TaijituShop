import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router";


// THIS IS FOR ANIMATION FOR DROPDOWN MENUS.
const dropdownAnimationStyle = `
  @keyframes slideInDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .dropdown-animate {
    animation: slideInDown 0.3s ease-out;
  }
`;


const Header = ({ onCategorySelect }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const categoryDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("taijitu_cart") || "[]");
      const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(totalItems);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cart-updated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cart-updated", updateCartCount);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }

      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    if (showDropdown || showProfileDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown, showProfileDropdown]);

  const handleCategoryClick = (category) => {
    if (onCategorySelect) {
      onCategorySelect(category);
    }
    setShowDropdown(false);
  };

  return (
    <>
      <style>{dropdownAnimationStyle}</style>
      <header className="px-10 2xl:px-27 py-10 flex items-center justify-between">
      <Link to="/">
        <img src="/logo-70.svg" alt="logo" className="w-14 h-5.25 select-none" />
      </Link>
      <ul className="flex items-center gap-x-10 text-base font-normal text-black">
        <li className="hover:cursor-pointer group">
            <Link to="/">
            <span className="relative pb-1 inline-block">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </span>
            </Link>
        </li>
        <li className="hover:cursor-pointer group relative" ref={categoryDropdownRef}>
            <button 
              type="button"
              onClick={() => {
                setShowDropdown(!showDropdown);
                setShowProfileDropdown(false);
              }}
              className="flex items-center gap-x-2 hover:cursor-pointer"
            >
            <span className="relative pb-1 inline-block">
              Categories
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </span>
            <img className="size-3" src="/Down.svg" alt="" />
            </button>
            
            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-md shadow-2xl z-50 min-w-48 dropdown-animate">
                <button
                  onClick={() => handleCategoryClick(null)}
                  className="w-full text-left px-4 py-2 hover:cursor-pointer hover:bg-gray-100 transition-colors first:rounded-t-md capitalize text-sm font-semibold border-b border-gray-200"
                >
                  All
                </button>
                {categories.map((category) => (
                  <button
                    key={category.slug}
                    onClick={() => handleCategoryClick(category.slug)}
                    className="w-full text-left px-4 py-2 hover:cursor-pointer hover:bg-gray-100 transition-colors last:rounded-b-md capitalize text-sm"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            )}
        </li>
        <li className="hover:cursor-pointer group">
            <Link to="/contact">
            <span className="relative pb-1 inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </span>
            </Link>
        </li>
        <li className="hover:cursor-pointer group">
            <Link to="/blog">
            <span className="relative pb-1 inline-block">
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </span>
            </Link>
        </li>
      </ul>
      <div className="flex items-center gap-x-7.5">
        <div className="relative" ref={profileDropdownRef}>
        <button
          type="button"
          onClick={() => {
            setShowProfileDropdown(!showProfileDropdown);
            setShowDropdown(false);
          }}
          className="flex items-center gap-x-2 hover:cursor-pointer"
        >
          <img src="/profile.svg" alt="profile" className="size-5 hover:scale-105 transition-all duration-200 ease-in-out" />
          <img className="size-3" src="/Down.svg" alt="" />
        </button>
        {showProfileDropdown && (
          <div className="absolute top-full -right-6 mt-2 bg-white border border-gray-200 rounded-md shadow-2xl z-50 min-w-36 dropdown-animate">
            <Link
              to="/login"
              onClick={() => setShowProfileDropdown(false)}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors first:rounded-t-md text-sm"
            >
              Login
            </Link>
            <div className="flex items-center justify-center py-0.5">
              <hr className="border-gray-300 w-8 mx-auto" />
              <hr className="border-gray-300 w-8 mx-auto" />
              <hr className="border-gray-300 w-8 mx-auto" />
            </div>
            <Link
              to="/signup"
              onClick={() => setShowProfileDropdown(false)}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors last:rounded-b-md text-sm"
            >
              Signup
            </Link>
          </div>
        )}
        </div>
        <Link to="/basket" className="hover:cursor-pointer relative">
          <img src="/basket.svg" alt="bag" className="size-5 hover:scale-105 transition-all duration-200 ease-in-out" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs font-medium rounded-full size-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
    </>
  );
};

export default Header;