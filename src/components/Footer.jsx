import React from "react";

const Footer = () => {
  return (
    <div className="mt-42 bg-[#666666] w-full h-fit ">
      <div className="px-25 py-14 flex items-center justify-center">
        <img
          className="select-none w-350 2xl:w-500"
          src="/Frame 172.svg"
          alt=""
        />
      </div>

      <div className="bg-[#3D3D3D] w-full h-fit">
        <div className="px-25 py-37.5 flex flex-col w-full max-w-[1600px] mx-auto items-center justify-center">
          <div className="py-20 flex flex-col items-center justify-center text-center mb-10 -mt-15">
            <img
              className="select-none size-35 2xl:size-50 -mb-5"
              src="/Main.svg"
              alt=""
            />

            <p className="text-[#FAFAFA] text-[33px] 2xl:text-[44px] font-normal">
              Subscribe To Your Newsletter to Stay <br /> Updated About
              Discounts
            </p>

            <div className="relative w-full max-w-88 2xl:max-w-94 mt-10">
              <input
                placeholder="person@gmail.com"
                type="email"
                className="border-2 border-[#D3D3D3] bg-[#00000026] rounded-full px-5 py-4 2xl:py-5.5 w-full font-normal text-[#CECCCC] text-[15px] 2xl:text-[16px] focus:outline-none focus:border-[#545454] transition-all duration-300 ease-in-out focus:shadow-2xl pr-14"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#282828] rounded-full p-3 hover:bg-[#2D2D2D] transition-all duration-300 hover:cursor-pointer">
                <img src="/NewArr.svg" alt="arrow" className="size-5.5" />
              </button>
            </div>
          </div>

          <div className="w-full h-fit">
            <div className="px-25 flex items-center justify-center">
              <div className="w-full grid grid-cols-5 gap-x-24 text-[#FAFAFA]">
                <div className="flex flex-col gap-y-8 2xl:gap-y-10">
                  <h3 className="text-[17px] 2xl:text-[19px] font-normal uppercase tracking-wider text-[#9A9A9A]">
                    Products
                  </h3>
                  <ul className="flex flex-col gap-y-6">
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-y-8 2xl:gap-y-10">
                  <h3 className="text-[17px] 2xl:text-[19px] font-normal uppercase tracking-wider text-[#9A9A9A]">
                    Legal Pages
                  </h3>
                  <ul className="flex flex-col gap-y-6">
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-y-8 2xl:gap-y-10">
                  <h3 className="text-[18px] 2xl:text-[20px] font-normal uppercase tracking-wider text-[#9A9A9A]">
                    Products
                  </h3>
                  <ul className="flex flex-col gap-y-6">
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-y-8 2xl:gap-y-10">
                  <h3 className="text-[18px] 2xl:text-[20px] font-normal uppercase tracking-wider text-[#9A9A9A]">
                    Products
                  </h3>
                  <ul className="flex flex-col gap-y-6 2xl:gap-y-7">
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-y-8 2xl:gap-y-10">
                  <h3 className="text-[18px] 2xl:text-[20px] font-normal uppercase tracking-wider text-[#9A9A9A]">
                    Legal Pages
                  </h3>
                  <ul className="flex flex-col gap-y-6">
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum Text
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[18px] 2xl:text-[20px] font-light"
                      >
                        Lorem Ipsum
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="w-screen max-w-[2800px] border-t border-[#DDDDDD]" />

        <div className="w-screen flex items-center justify-center py-8 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <p className="text-white text-[17px] font-normal">
            Copyright © 2026 TaijituShop. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
