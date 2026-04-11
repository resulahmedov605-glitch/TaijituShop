import React from "react";
import { Link } from "react-router";

const SignUp = () => {
  return (
    <div className="px-25 py-8">
      <div className="flex items-stretch justify-stretch rounded-[10px] border border-[#DEDFE1] w-full">
        <div className="w-full h-full pt-7.5 pb-32 pl-10 pr-12">
          <h2 className="text-4xl font-bold text-[#3D3D3D] mb-4">SignUp</h2>
          <p className="text-[#949494] mb-13.5">
            Already Have An Account,{" "}
            <Link to="/login" className="underline text-[#2B2B2B]">Login</Link>
          </p>
          <form className="flex flex-col gap-y-7">
            <div className="flex items-center gap-x-10 w-full">
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>Fullname</label>
                <div className="w-full h-13 border border-[#DEDFE1] py-2.5 px-3.5 rounded-full">
                  <input
                    type="text"
                    placeholder="michael"
                    className="w-full h-full outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>Email</label>
                <div className="w-full h-13 border border-[#DEDFE1] py-2.5 px-3.5 rounded-full">
                  <input
                    type="text"
                    placeholder="michael.joe@xmail.com"
                    className="w-full h-full outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-x-10 w-full">
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>Password</label>
                <div className="flex items-center w-full h-13 border border-[#DEDFE1] py-2.5 px-3.5 rounded-full">
                  <input
                    type="password"
                    placeholder="******"
                    className="w-full h-full outline-none"
                  />
                  <img src="/eye.svg" alt="eye" className="size-7.75" />
                </div>
              </div>
              <div className="flex flex-col gap-y-2.5 w-full">
                <label>Confirm Password</label>
                <div className="flex items-center w-full h-13 border border-[#DEDFE1] py-2.5 px-3.5 rounded-full">
                  <input
                    type="password"
                    placeholder="******"
                    className="w-full h-full outline-none"
                  />
                  <img src="/eye.svg" alt="eye" className="size-7.75" />
                </div>
              </div>
            </div>
            <div className="flex gap-x-2">
                <input
               className="size-6 bg-[#F0F2F54D] border border-[#DEDFE1] accent-[#282828]"
                type="checkbox" id="terms" />
                <label htmlFor="terms">I have read and agreed to the Terms of Service and Privacy Policy</label>
            </div>
            <button className="hover:cursor-pointer hover:bg-white hover:text-[#282828] border hover:border-[#282828] transition-all duration-300 ease-in-out flex items-center justify-center text-base font-normal w-full h-15 rounded-full text-white bg-[#282828] py-4 px-6">
              <span>Create Account</span>
            </button>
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

export default SignUp;
