import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import useHeaderStore from "../stores/headerStore";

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

const ResponsiveHeader = ({ variant = "light" }) => {
  const isDark = variant === "dark";
  const { setSelectedCategory } = useHeaderStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const categoryDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const languageDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navigate = useNavigate();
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

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  const logoSrc = isDark ? "/WhiteMainLogo.svg" : "/logo-70.svg";
  const profileSrc = isDark ? "/User.svg" : "/profile.svg";
  const basketSrc = isDark ? "/WhiteBasket.svg" : "/basket.svg";
  const arrowSrc = isDark ? "/WhiteArrDown.svg" : "/Down.svg";
  const textClass = isDark ? "text-white" : "text-black";
  const underlineClass = isDark ? "bg-white" : "bg-black";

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

      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setShowMobileMenu(false);
        setShowMobileCategories(false);
      }
    };

    if (
      showDropdown ||
      showProfileDropdown ||
      showLanguageDropdown ||
      showMobileMenu
    ) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown, showProfileDropdown, showLanguageDropdown, showMobileMenu]);

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
    setShowMobileCategories(false);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setShowDropdown(false);
    closeMobileMenu();
    navigate("/products");
  };

  const navLinkClass = "relative inline-block pb-1";

  return (
    <>
      <style>{dropdownAnimationStyle}</style>
      <header
        className={`relative z-50 px-4 py-5 sm:px-6 lg:px-10 lg:py-10 2xl:px-27 ${
          isDark ? "bg-[#666666]" : "bg-white"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            className="flex shrink-0 flex-col items-center justify-center gap-1"
            to="/"
            onClick={closeMobileMenu}
          >
            <img src={logoSrc} alt="logo" className="h-5.25 w-14 select-none" />
            <span
              className={`hidden text-sm font-bold sm:block md:text-md ${
                isDark ? "text-white" : "text-[#3D3D3D]"
              } select-none`}
            >
              Taijitu Shop
            </span>
          </Link>

          <nav className={`hidden lg:block ${textClass}`}>
            <ul className="flex items-center gap-x-10 text-base font-normal">
              <li className="group">
                <Link to="/">
                  <span className={navLinkClass}>
                    {t("home")}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${underlineClass}`}
                    />
                  </span>
                </Link>
              </li>
              <li className="group relative" ref={categoryDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setShowDropdown(!showDropdown);
                    setShowProfileDropdown(false);
                  }}
                  className="flex items-center gap-x-2 hover:cursor-pointer"
                >
                  <span className={navLinkClass}>
                    {t("categories")}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${underlineClass}`}
                    />
                  </span>
                  <img className="size-3" src={arrowSrc} alt="" />
                </button>

                {showDropdown && (
                  <div className="dropdown-animate absolute left-0 top-full z-50 mt-2 max-h-96 min-w-56 overflow-y-auto rounded-md border border-gray-200 bg-white text-black shadow-2xl">
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(null)}
                      className="w-full border-b border-gray-200 px-4 py-2 text-left text-sm font-semibold capitalize transition-colors first:rounded-t-md hover:cursor-pointer hover:bg-gray-100"
                    >
                      {t("allCategories")}
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => handleCategoryClick(category.slug)}
                        className="w-full px-4 py-2 text-left text-sm capitalize transition-colors last:rounded-b-md hover:cursor-pointer hover:bg-gray-100"
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </li>
              <li className="group">
                <Link to="/contact">
                  <span className={navLinkClass}>
                    {t("contact")}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${underlineClass}`}
                    />
                  </span>
                </Link>
              </li>
              <li className="group">
                <Link to="/blog">
                  <span className={navLinkClass}>
                    {t("blog")}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${underlineClass}`}
                    />
                  </span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-x-3 sm:gap-x-5 lg:gap-x-7.5">
            <div className="relative hidden lg:block" ref={profileDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowDropdown(false);
                }}
                className="flex items-center gap-x-2 hover:cursor-pointer"
              >
                <img
                  src={profileSrc}
                  alt="profile"
                  className="size-5 transition-all duration-200 ease-in-out hover:scale-110"
                />
                <img className="size-3" src={arrowSrc} alt="" />
              </button>
              {showProfileDropdown && (
                <div className="dropdown-animate absolute -right-6 top-full z-50 mt-2 min-w-36 rounded-md border border-gray-200 bg-white text-black shadow-2xl">
                  <Link
                    to="/login"
                    onClick={() => setShowProfileDropdown(false)}
                    className="block w-full px-4 py-2 text-left text-sm transition-colors first:rounded-t-md hover:bg-gray-100"
                  >
                    Login
                  </Link>
                  <div className="flex items-center justify-center py-0.5">
                    <hr className="mx-auto w-8 border-gray-300" />
                    <hr className="mx-auto w-8 border-gray-300" />
                    <hr className="mx-auto w-8 border-gray-300" />
                  </div>
                  <Link
                    to="/signup"
                    onClick={() => setShowProfileDropdown(false)}
                    className="block w-full px-4 py-2 text-left text-sm transition-colors last:rounded-b-md hover:bg-gray-100"
                  >
                    Signup
                  </Link>
                </div>
              )}
            </div>

            <Link to="/basket" className="relative hover:cursor-pointer">
              <img
                src={basketSrc}
                alt="bag"
                className="size-5 transition-all duration-200 ease-in-out hover:scale-110"
              />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-gray-500 text-xs font-medium text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="relative" ref={languageDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setShowLanguageDropdown(!showLanguageDropdown);
                  setShowDropdown(false);
                  setShowProfileDropdown(false);
                }}
                className={`flex items-center gap-x-2 rounded-md border-2 px-2 py-1.5 shadow-md transition-all duration-300 ease-in-out hover:cursor-pointer hover:shadow-lg sm:px-3 ${
                  isDark
                    ? "border-gray-400 bg-neutral-500 hover:bg-gray-50"
                    : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                } group`}
              >
                <span className="text-lg">{currentLanguage.flag}</span>
                <span
                  className={`hidden text-sm font-semibold sm:inline ${
                    isDark
                      ? "text-white group-hover:text-gray-900"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {currentLanguage.label}
                </span>
                <img
                  className={`size-3 transition-transform duration-300 ${
                    isDark ? "group-hover:brightness-0" : ""
                  } ${showLanguageDropdown ? "rotate-180" : ""}`}
                  src={arrowSrc}
                  alt="toggle"
                />
              </button>

              {showLanguageDropdown && (
                <div className="dropdown-animate absolute right-0 top-full z-50 mt-2 min-w-44 overflow-hidden rounded-md border border-gray-200 bg-white shadow-2xl">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      onClick={() => {
                        i18n.changeLanguage(language.code);
                        setShowLanguageDropdown(false);
                      }}
                      className={`flex w-full items-center gap-x-3 border-b border-gray-300 px-4 py-3 text-sm transition-all duration-200 hover:cursor-pointer ${
                        i18n.language === language.code
                          ? "border-l-5 border-l-slate-500 bg-slate-200 font-medium text-black"
                          : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
                      }`}
                    >
                      <span className="text-lg">{language.flag}</span>
                      <span className="font-semibold">{language.label}</span>
                      {i18n.language === language.code && (
                        <svg
                          className="ml-auto size-4 text-black"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowMobileMenu(!showMobileMenu);
                setShowDropdown(false);
                setShowProfileDropdown(false);
              }}
              className={`flex size-10 items-center justify-center rounded-md border transition-colors duration-200 lg:hidden ${
                isDark
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-gray-300 text-black hover:bg-gray-100"
              }`}
              aria-label="Toggle navigation"
              aria-expanded={showMobileMenu}
            >
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-0.5 w-5 transition-all ${
                    isDark ? "bg-white" : "bg-black"
                  } ${showMobileMenu ? "translate-y-2 rotate-45" : ""}`}
                />
                <span
                  className={`block h-0.5 w-5 transition-opacity ${
                    isDark ? "bg-white" : "bg-black"
                  } ${showMobileMenu ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 w-5 transition-all ${
                    isDark ? "bg-white" : "bg-black"
                  } ${showMobileMenu ? "-translate-y-2 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div
            ref={mobileMenuRef}
            className="dropdown-animate mt-5 rounded-2xl border border-gray-200 bg-white p-4 text-black shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2 text-base">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                {t("home")}
              </Link>

              <button
                type="button"
                onClick={() => setShowMobileCategories(!showMobileCategories)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-gray-100"
              >
                <span>{t("categories")}</span>
                <img
                  className={`size-3 transition-transform ${
                    showMobileCategories ? "rotate-180" : ""
                  }`}
                  src="/Down.svg"
                  alt=""
                />
              </button>

              {showMobileCategories && (
                <div className="max-h-72 overflow-y-auto rounded-xl bg-gray-50 py-2">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(null)}
                    className="w-full px-5 py-2 text-left text-sm font-semibold hover:bg-gray-100"
                  >
                    {t("allCategories")}
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      onClick={() => handleCategoryClick(category.slug)}
                      className="w-full px-5 py-2 text-left text-sm capitalize hover:bg-gray-100"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                {t("contact")}
              </Link>
              <Link
                to="/blog"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                {t("blog")}
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-200 pt-4">
              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="rounded-full border border-[#282828] px-4 py-3 text-center text-sm font-semibold text-[#282828] transition-colors hover:bg-[#282828] hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={closeMobileMenu}
                className="rounded-full bg-[#282828] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Signup
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default ResponsiveHeader;
