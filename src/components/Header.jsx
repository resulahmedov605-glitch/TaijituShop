import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router";

const Header = ({ onCategorySelect }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  const handleCategoryClick = (category) => {
    if (onCategorySelect) {
      onCategorySelect(category);
    }
    setShowDropdown(false);
  };

  return (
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
        <li className="hover:cursor-pointer group relative" ref={dropdownRef}>
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-x-2 hover:cursor-pointer"
            >
            <span className="relative pb-1 inline-block">
              Categories
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
            </span>
            <img className="size-3" src="/Down.svg" alt="" />
            </button>
            
            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-md shadow-2xl z-50 min-w-48">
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
        <button className="flex items-center gap-x-2 hover:cursor-pointer">
          <img src="/profile.svg" alt="profile" className="size-5 hover:scale-105 transition-all duration-200 ease-in-out" />
          <img className="size-3" src="/Down.svg" alt="" />
        </button>
        <button className="hover:cursor-pointer">
          <img src="/basket.svg" alt="bag" className="size-5 hover:scale-105 transition-all duration-200 ease-in-out" />
        </button>
      </div>
    </header>
  );
};

export default Header;
