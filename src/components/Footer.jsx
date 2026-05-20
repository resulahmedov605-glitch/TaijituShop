import React from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className="mt-20 h-fit w-full overflow-hidden bg-[#666666] lg:mt-42">
      <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-25 lg:py-14">
        <img
          className="w-full max-w-300 select-none 2xl:max-w-500"
          src="/Frame 172.svg"
          alt=""
        />
      </div>

      <div className="h-fit w-full bg-[#3D3D3D]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-center px-4 py-16 sm:px-8 lg:px-25 lg:py-37.5">
          <div className="-mt-8 mb-8 flex flex-col items-center justify-center py-10 text-center lg:-mt-15 lg:mb-10 lg:py-20">
            <img
              className="-mb-4 size-28 select-none sm:size-35 2xl:size-50"
              src="/Main.svg"
              alt=""
            />

            <p className="text-[26px] font-normal text-[#FAFAFA] sm:text-[33px] 2xl:text-[44px]">
              {t("subscribeNewsletterLine1")} <br /> {t("subscribeNewsletterLine2")}
            </p>

            <div className="relative mt-8 w-full max-w-88 2xl:max-w-94 lg:mt-10">
              <input
                placeholder={t("emailPlaceholder")}
                type="email"
                className="border-2 border-[#D3D3D3] bg-[#00000026] rounded-full px-5 py-4 2xl:py-5.5 w-full font-normal text-[#CECCCC] text-[15px] 2xl:text-[16px] focus:outline-none focus:border-[#545454] transition-all duration-300 ease-in-out focus:shadow-2xl pr-14"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#282828] rounded-full p-3 hover:bg-[#2D2D2D] transition-all duration-300 hover:cursor-pointer">
                <img src="/NewArr.svg" alt="arrow" className="size-5.5" />
              </button>
            </div>
          </div>

          <div className="w-full h-fit">
            <div className="flex items-center justify-center px-0 lg:px-25">
              <div className="grid w-full grid-cols-1 gap-10 text-[#FAFAFA] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-16 2xl:gap-x-24">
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

        <hr className="w-full border-t border-[#DDDDDD]" />

        <div className="flex w-full items-center justify-center px-4 py-8 text-center">
          <p className="text-[15px] font-normal text-white sm:text-[17px]">
            {t("copyright")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
