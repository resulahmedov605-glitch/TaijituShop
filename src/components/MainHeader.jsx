import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import useHeaderStore from "../stores/headerStore";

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

const Header = () => {
  const { setSelectedCategory } = useHeaderStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const categoryDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const languageDropdownRef = useRef(null);

  const { t, i18n } = useTranslation();

  const languages = [
    { code: "en", label: "EN", flag: "🇬🇧" },
    { code: "aze", label: "AZE", flag: "🇦🇿" },
    { code: "tr", label: "TR", flag: "🇹🇷" },
    { code: "ru", label: "RU", flag: "🇷🇺" },
    { code: "fr", label: "FR", flag: "🇫🇷" },
    { code: "de", label: "DE", flag: "🇩🇪" },
    { code: "es", label: "ES", flag: "🇪🇸" },
    { code: "it", label: "IT", flag: "🇮🇹" },
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("taijitu_cart") || "[]");
      const totalItems = cart.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0,
      );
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
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }

      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target)
      ) {
        setShowProfileDropdown(false);
      }

      if (
        languageDropdownRef.current &&
        !languageDropdownRef.current.contains(event.target)
      ) {
        setShowLanguageDropdown(false);
      }
    };

    if (showDropdown || showProfileDropdown || showLanguageDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown, showProfileDropdown, showLanguageDropdown]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setShowDropdown(false);
    navigate("/products");
  };

  return (
    <>
      <style>{dropdownAnimationStyle}</style>
      <header className="px-10 2xl:px-27 py-10 bg-[#666666] flex items-center justify-between">
        <Link
          className="flex flex-col items-center justify-center gap-1"
          to="/"
        >
          <img
            src="/WhiteMainLogo.svg"
            alt="logo"
            className="w-14 h-5.25 select-none"
          />
          <span className="text-md font-bold text-white ml-2 select-none">
            Taijitu Shop
          </span>
        </Link>
        <ul className="flex items-center gap-x-10 text-base font-normal text-white">
          <li className="hover:cursor-pointer group">
            <Link to="/">
              <span className="relative pb-1 inline-block">
                {t("home")}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
          </li>
          <li
            className="hover:cursor-pointer group relative"
            ref={categoryDropdownRef}
          >
            <button
              type="button"
              onClick={() => {
                setShowDropdown(!showDropdown);
                setShowProfileDropdown(false);
              }}
              className="flex items-center gap-x-2 hover:cursor-pointer"
            >
              <span className="relative pb-1 inline-block">
                {t("categories")}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </span>
              <img className="size-3" src="/WhiteArrDown.svg" alt="" />
            </button>

            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 text-black bg-white border border-gray-200 rounded-md shadow-2xl z-50 min-w-48 dropdown-animate">
                <button
                  onClick={() => handleCategoryClick(null)}
                  className="w-full text-left px-4 py-2 hover:cursor-pointer hover:bg-gray-100 transition-colors first:rounded-t-md capitalize text-sm font-semibold border-b border-gray-200"
                >
                  {t("allCategories")}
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
                {t("contact")}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
          </li>
          <li className="hover:cursor-pointer group">
            <Link to="/blog">
              <span className="relative pb-1 inline-block">
                {t("blog")}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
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
              <img
                src="/User.svg"
                alt="profile"
                className="size-5 hover:scale-110 transition-all duration-200 ease-in-out"
              />
              <img className="size-3" src="/WhiteArrDown.svg" alt="" />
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
            <img
              src="/WhiteBasket.svg"
              alt="bag"
              className="size-5 hover:scale-110 transition-all duration-200 ease-in-out"
            />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs font-medium rounded-full size-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {/* Language Switcher */}
          <div className="relative" ref={languageDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setShowLanguageDropdown(!showLanguageDropdown);
                setShowDropdown(false);
                setShowProfileDropdown(false);
              }}
              className="flex items-center gap-x-2 px-3 py-1.5 shadow-md bg-neutral-500 hover:shadow-lg hover:cursor-pointer border-2 border-gray-400 rounded-md hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 ease-in-out group"
            >
              <span className="text-lg">{currentLanguage.flag}</span>
              <span className="text-sm font-semibold text-white group-hover:text-gray-900">
                {currentLanguage.label}
              </span>
              <img 
                className={`size-3 transition-transform duration-300 group-hover:brightness-0 ${showLanguageDropdown ? 'rotate-180' : ''}`} 
                src="/WhiteArrDown.svg" 
                alt="toggle" 
              />
            </button>

            {showLanguageDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-md shadow-2xl z-50 min-w-44 dropdown-animate overflow-hidden">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => {
                      i18n.changeLanguage(language.code);
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full flex items-center border-b border-gray-300 hover:cursor-pointer gap-x-3 px-4 py-3 text-sm transition-all duration-200 ${
                      i18n.language === language.code
                        ? 'bg-slate-200 border-l-5 border-l-slate-500 font-medium text-black'
                        : 'hover:bg-gray-100 text-gray-700 hover:scale-105 hover:shadow-md'
                    }`}
                  >
                    <span className="text-lg">{language.flag}</span>
                    <span className="font-semibold">{language.label}</span>
                    {i18n.language === language.code && (
                      <svg className="ml-auto w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
