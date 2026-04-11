import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error(t("pleaseEnterEmailOrPhone"));
      return;
    }

    if (!password.trim()) {
      toast.error(t("pleaseEnterPassword"));
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          resolve();
        }, 1000);
      }),
      
      {
        loading: t("loggingIn"),
        success: t("loginSuccessful"),
        error: t("loginFailed"),
      }
    ).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="px-25 py-8">
      <div className="flex items-stretch justify-stretch rounded-[10px] border border-[#DEDFE1] w-full">
        <div className="w-full h-full pt-7.5 pb-32 pl-10 pr-12">
          <h2 className="text-4xl font-bold text-[#3D3D3D] mb-4">{t("login")}</h2>
          <p className="text-[#949494] mb-13.5">
            {t("dontHaveAccount")}{" "}
            <Link to="/signup" className="underline text-[#2B2B2B]">
              {t("createAccount")}
            </Link>
          </p>
          <form className="flex flex-col gap-y-7" onSubmit={handleLogin}>
            <div className="flex flex-col gap-y-2.5">
              <label>{t("enterEmailOrPhone")}</label>
              <div className="w-full h-13 border-2 border-[#00000026] text-md 2xl:text-lg py-2.5 px-3.5 rounded-full shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md">
                <input
                  type="text"
                  placeholder="michael.joe@xmail.com"
                  className="w-full h-full outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col gap-y-2.5">
              <label>{t("enterPassword")}</label>
              <div className="flex items-center w-full h-13 border-2 text-md 2xl:text-lg border-[#00000026] py-2.5 px-3.5 rounded-full shadow-sm transition-all duration-300 focus-within:shadow-md focus-within:border-black">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                  className="w-full h-full outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="shrink-0 ml-2 cursor-pointer focus:outline-none transition-all duration-500 ease-in-out hover:scale-110 transform"
                  style={{
                    transform: `rotate(${showPassword ? 180 : 0}deg)`,
                  }}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#686868"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-eye-off-icon lucide-eye-off"
                    >
                      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                      <path d="m2 2 20 20" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#686868"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-eye-icon lucide-eye"
                    >
                      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="hover:cursor-pointer hover:bg-white hover:text-[#282828] border hover:border-[#282828] transition-all duration-300 ease-in-out flex items-center justify-center text-base font-normal w-full h-15 rounded-full text-white bg-[#282828] py-4 px-6"
            >
              <span>{t("loginUpper")}</span>
            </button>
            <Link
              to="/forgot-password"
              className="underline text-center text-[#2B2B2B] hover:cursor-pointer max-w-fit mx-auto"
            >
              {t("forgotPassword")}
            </Link>
          </form>
        </div>
        <div className="w-full overflow-hidden rounded-r-[10px]">
          <img
            src="/intro.jpg"
            alt="intro"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
