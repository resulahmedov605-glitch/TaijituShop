import React, { useState } from "react";
import { Link } from "react-router";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error(t("errorEmailRequired") || "Please enter your email");
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          resolve();
        }, 1500);
      }),
      {
        loading: t("resettingPassword") || "Sending reset link...",
        success: t("resetSuccess") || "Reset link sent successfully! Check your email.",
        error: t("resetFailed") || "Failed to send reset link. Please try again.",
      }
    );
  };

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-25">
      <div className="flex w-full flex-col items-stretch justify-stretch overflow-hidden rounded-[10px] border border-[#DEDFE1] lg:flex-row">
        <div className="h-full w-full px-6 py-8 sm:px-10 lg:pb-32 lg:pl-10 lg:pr-12 lg:pt-7.5">
          <h2 className="mb-4 text-3xl font-bold text-[#3D3D3D] sm:text-4xl">
            {t("forgotPasswordHeader") || "Forgot Password?"}
          </h2>
          <p className="mb-10 text-[#949494] lg:mb-13.5">
            {t("dontHaveAccount") || "Don't have an account,"}{" "}
            <Link to="/signup" className="underline text-[#2B2B2B]">
              {t("createAccount") || "create a new one."}
            </Link>
          </p>
          <form className="flex flex-col gap-y-7" onSubmit={handleResetPassword}>
            <div className="flex flex-col gap-y-2.5">
              <label>{t("enterYourEmail") || "Enter Your Email Address"}</label>
              <div className="h-13 w-full rounded-full border-2 border-[#00000026] px-3.5 py-2.5 text-md shadow-sm transition-all duration-300 focus-within:border-black focus-within:shadow-md 2xl:text-lg">
                <input
                  type="text"
                  placeholder="michael.joe@xmail.com"
                  className="w-full h-full outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              className="hover:cursor-pointer hover:bg-white hover:text-[#282828] border hover:border-[#282828] transition-all duration-300 ease-in-out flex items-center justify-center text-base font-normal w-full h-15 rounded-full text-white bg-[#282828] py-4 px-6"
            >
              <span>{t("sendResetLink") || "Send Reset Link"}</span>
            </button>
            <Link
              to="/login"
              className="underline text-center text-[#2B2B2B] hover:cursor-pointer max-w-fit mx-auto"
            >
              {t("backToLogin") || "Back to Login"}
            </Link>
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

export default ForgotPassword;
