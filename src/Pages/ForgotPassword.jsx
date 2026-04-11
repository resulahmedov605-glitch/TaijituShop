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
    <div className="px-25 py-8">
      <div className="flex items-stretch justify-stretch rounded-[10px] border border-[#DEDFE1] w-full">
        <div className="w-full h-full pt-7.5 pb-32 pl-10 pr-12">
          <h2 className="text-4xl font-bold text-[#3D3D3D] mb-4">
            {t("forgotPasswordHeader") || "Forgot Password?"}
          </h2>
          <p className="text-[#949494] mb-13.5">
            {t("dontHaveAccount") || "Don't have an account,"}{" "}
            <Link to="/signup" className="underline text-[#2B2B2B]">
              {t("createAccount") || "create a new one."}
            </Link>
          </p>
          <form className="flex flex-col gap-y-7" onSubmit={handleResetPassword}>
            <div className="flex flex-col gap-y-2.5">
              <label>{t("enterYourEmail") || "Enter Your Email Address"}</label>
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

export default ForgotPassword;