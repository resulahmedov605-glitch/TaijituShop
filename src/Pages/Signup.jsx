import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";

const SignUp = () => {
  const { t } = useTranslation();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleSignup = (e) => {
    e.preventDefault();

    // Check if all fields are empty
    const allEmpty = !fullname.trim() && !email.trim() && !password.trim() && !confirmPassword.trim() && !terms;
    if (allEmpty) {
      toast.error(t("signupErrorFillFields") || "Please fill in all the fields above");
      return;
    }

    // Check each field individually
    if (!fullname.trim()) {
      toast.error(t("errorFullnameRequired") || "Please enter your full name");
      return;
    }

    if (!email.trim()) {
      toast.error(t("errorEmailRequired") || "Please enter your email");
      return;
    }

    if (!password.trim()) {
      toast.error(t("errorPasswordRequired") || "Please enter a password");
      return;
    }

    if (password.length < 4) {
      toast.error(t("errorPasswordLength") || "Password must be at least 4 characters");
      return;
    }

    if (!confirmPassword.trim()) {
      toast.error(t("errorPasswordRequired") || "Please enter a password");
      return;
    }

    if (password !== confirmPassword) {
      toast.error(t("errorPasswordMatch") || "Passwords do not match");
      return;
    }

    if (!terms) {
      toast.error(t("errorTermsRequired") || "You must agree to the terms and conditions");
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          resolve();
        }, 1000);
      }),
      {
        loading: t("creating") || "Creating account...",
        success: t("signupSuccess") || "Account created successfully!",
        error: t("signupFailed") || "Signup failed",
      }
    ).then(() => {
      navigate("/login");
    });
  };

  
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-25">
      <div className="flex w-full flex-col items-stretch justify-stretch overflow-hidden rounded-[10px] border border-[#DEDFE1] lg:flex-row">
        <div className="h-full w-full px-6 py-8 sm:px-10 lg:pb-32 lg:pl-10 lg:pr-12 lg:pt-7.5">
          <h2 className="mb-4 text-3xl font-bold text-[#3D3D3D] sm:text-4xl">{t("signupHeader")}</h2>
          <p className="mb-10 text-[#949494] lg:mb-13.5">
            {t("alreadyHaveAccount")}{" "}
            <Link to="/login" className="underline text-[#2B2B2B]">{t("doLogin")}</Link>
          </p>
          <form className="flex flex-col gap-y-7" onSubmit={handleSignup}>
            <div className="flex w-full flex-col gap-7 md:flex-row md:items-center md:gap-x-10">
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>{t("fullname")}</label>
                <div className="h-13 w-full rounded-full border-2 border-[#00000026] px-3.5 py-2.5 shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md">
                  <input
                    type="text"
                    placeholder="michael"
                    className="w-full h-full outline-none"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>{t("email")}</label>
                <div className="h-13 w-full rounded-full border-2 border-[#00000026] px-3.5 py-2.5 shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md">
                  <input
                    type="text"
                    placeholder="michael.joe@xmail.com"
                    className="w-full h-full outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-7 md:flex-row md:items-center md:gap-x-10">
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>{t("password")}</label>
                <div className="flex h-13 w-full items-center rounded-full border-2 border-[#00000026] px-3.5 py-2.5 shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md">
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
                        className="lucide lucide-eye-off"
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
                        className="lucide lucide-eye"
                      >
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>{t("confirmPassword")}</label>
                <div className="flex h-13 w-full items-center rounded-full border-2 border-[#00000026] px-3.5 py-2.5 shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="******"
                    className="w-full h-full outline-none"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={toggleConfirmPasswordVisibility}
                    className="shrink-0 ml-2 cursor-pointer focus:outline-none transition-all duration-500 ease-in-out hover:scale-110 transform"
                    style={{
                      transform: `rotate(${showConfirmPassword ? 180 : 0}deg)`,
                    }}
                  >
                    {showConfirmPassword ? (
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
                        className="lucide lucide-eye-off"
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
                        className="lucide lucide-eye"
                      >
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-x-2">
                <input
               className="size-6 bg-[#F0F2F54D] border border-[#DEDFE1] accent-[#282828] hover:cursor-pointer"
                type="checkbox" id="terms" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                <label className="hover:cursor-pointer select-none" htmlFor="terms">{t("termsAndConditions")}</label>
            </div>
            <button type="submit" className="hover:cursor-pointer hover:bg-white hover:text-[#282828] border hover:border-[#282828] transition-all duration-300 ease-in-out flex items-center justify-center text-base font-normal w-full h-15 rounded-full text-white bg-[#282828] py-4 px-6">
              <span>{t("signupUpper")}</span>
            </button>
          </form>
        </div>
        <div className="hidden w-full overflow-hidden lg:block lg:rounded-r-[10px]">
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

export default SignUp;
