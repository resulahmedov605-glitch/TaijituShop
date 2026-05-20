import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const CART_STORAGE_KEY = "taijitu_cart";

const Basket = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(() =>
    JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"),
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );
  const discount = 0;
  const grandTotal = subtotal - discount;

  const persistCart = (nextCart) => {
    setCartItems(nextCart);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const handleDecrease = (productId) => {
    const nextCart = cartItems.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) }
        : item
    );
    persistCart(nextCart);
  };

  const handleIncrease = (productId) => {
    const nextCart = cartItems.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.min(99, (item.quantity || 1) + 1) }
        : item
    );
    persistCart(nextCart);
  };

  const handleRemoveItem = (productId) => {
    const nextCart = cartItems.filter((item) => item.id !== productId);
    persistCart(nextCart);
  };



// TOAST PLACE HERE:


  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error(t("basketEmpty") || "Your basket is empty. Please add items before checkout.");
      return;
    }

    persistCart([])
    toast
        .promise(
          new Promise((resolve) => {
            setTimeout(() => {
              resolve();
            }, 1000);
          }),
          {
            loading: t("placingOrder") || "Placing your order...",
            success: t("orderPlaced") || "Order Placed Successfully!",
            error: t("failedToPlaceOrder") || "Failed to Place Order",
          }
        )
  };

  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=4`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-25">
      <div className="mb-20 lg:mb-42.5">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[820px] border-separate border-spacing-0 overflow-hidden rounded-2xl shadow-lg">
              <thead>
                <tr className="text-white h-20">
                  <th className="w-10 bg-[#A6A6A6]"></th>
                  <th className="text-left text-[22px] font-light bg-[#A6A6A6]">
                    {t("product")}
                  </th>
                  <th className="text-left text-[22px] font-light bg-[#A6A6A6]">
                    {t("price")}
                  </th>
                  <th className="text-left text-[22px] font-light bg-[#A6A6A6]">
                    {t("quantity")}
                  </th>
                  <th className="text-left text-[22px] font-light bg-[#A6A6A6]">
                    {t("total")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartItems.length === 0 ? (
                  <tr className="align-middle h-30">
                    <td
                      colSpan={5}
                      className="border border-[#EAEAEA] bg-white text-center text-[#717171] text-lg font-medium"
                    >
                     {t("basketEmpty")}
                    </td>
                  </tr>
                ) : (
                  cartItems.map((item) => {
                    const itemTotal = (item.price || 0) * (item.quantity || 1);

                    return (
                      <tr key={item.id} className="align-middle h-30 ">
                        
                        <td className="border-y border-l border-[#EAEAEA] bg-white">
                          <div className="w-full h-full flex justify-center items-center">
                            <img className="hover:cursor-pointer hover:scale-110 transition-all duration-200 ease-in-out hover:bg-gray-200 p-1 rounded-md"
                              src="/Delete.svg"
                              alt=""
                              onClick={() => handleRemoveItem(item.id)}
                            />
                          </div>
                        </td>

                        <td className="border-y border-[#EAEAEA] bg-white">
                          <div className="flex items-center gap-x-6">
                            <img
                              src={item.thumbnail || "/logo-70.svg"}
                              alt="product"
                              className="size-19 rounded-xl object-cover border border-[#EAEAEA] bg-[#D9D9D9]"
                            />
                            
                            <span className="text-[18px] font-normal text-[#414141]">
                              {item.title || "Product Name"}
                            </span>
                          </div>
                        </td>
                        
                        <td className="text-lg text-[#949494] border-y border-[#EAEAEA] bg-white">
                          ${item.price}
                        </td>
                        
                        <td className="border-y border-[#EAEAEA] bg-white">
                          <div className="flex items-center justify-between text-[18px] font-bold text-[#414141] w-36 h-12.5 rounded-full border border-[#D7D7D7] px-3">
                            <button
                              type="button"
                              className={`inline-flex items-center justify-center size-8 rounded-full select-none transition-all duration-150 ease-in-out ${
                                (item.quantity || 1) === 1
                                  ? "opacity-35 cursor-not-allowed"
                                  : "hover:cursor-pointer hover:bg-[#F4F4F4] active:scale-95"
                              }`}
                              onClick={() => handleDecrease(item.id)}
                              disabled={(item.quantity || 1) === 1}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#000000"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-minus"
                              >
                                <path d="M5 12h14" />
                              </svg>
                            </button>
                            <span className="text-lg min-w-6 text-center">
                              {item.quantity || 1}
                            </span>
                            <button
                              type="button"
                              className="inline-flex items-center justify-center size-8 rounded-full select-none transition-all duration-150 ease-in-out hover:cursor-pointer hover:bg-[#F4F4F4] active:scale-95"
                              onClick={() => handleIncrease(item.id)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#000000"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-plus"
                              >
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                              </svg>
                            </button>
                          </div>
                        </td>
                        <td className="text-lg font-semibold text-[#6d6d6d] border-y border-r border-[#EAEAEA] bg-white">
                          ${itemTotal}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
            </div>

            <div className="grid gap-4 lg:hidden">
              {cartItems.length === 0 ? (
                <div className="rounded-2xl border border-[#EAEAEA] bg-white p-8 text-center text-lg font-medium text-[#717171] shadow-md">
                  {t("basketEmpty")}
                </div>
              ) : (
                cartItems.map((item) => {
                  const itemTotal = (item.price || 0) * (item.quantity || 1);

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-md"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.thumbnail || "/logo-70.svg"}
                          alt="product"
                          className="size-24 shrink-0 rounded-xl border border-[#EAEAEA] bg-[#D9D9D9] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-base font-semibold text-[#414141]">
                              {item.title || "Product Name"}
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(item.id)}
                              className="rounded-md p-1 transition-colors hover:bg-gray-100"
                              aria-label="Remove item"
                            >
                              <img src="/Delete.svg" alt="" className="size-5" />
                            </button>
                          </div>
                          <p className="mt-1 text-sm text-[#949494]">
                            {t("price")}: ${item.price}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#6d6d6d]">
                            {t("total")}: ${itemTotal}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-[#414141]">
                          {t("quantity")}
                        </span>
                        <div className="flex h-12 w-36 items-center justify-between rounded-full border border-[#D7D7D7] px-3 text-[18px] font-bold text-[#414141]">
                          <button
                            type="button"
                            className={`inline-flex size-8 items-center justify-center rounded-full transition-all duration-150 ease-in-out ${
                              (item.quantity || 1) === 1
                                ? "cursor-not-allowed opacity-35"
                                : "hover:bg-[#F4F4F4] active:scale-95"
                            }`}
                            onClick={() => handleDecrease(item.id)}
                            disabled={(item.quantity || 1) === 1}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#000000"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                            </svg>
                          </button>
                          <span className="min-w-6 text-center text-lg">
                            {item.quantity || 1}
                          </span>
                          <button
                            type="button"
                            className="inline-flex size-8 items-center justify-center rounded-full transition-all duration-150 ease-in-out hover:bg-[#F4F4F4] active:scale-95"
                            onClick={() => handleIncrease(item.id)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#000000"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="M12 5v14" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="h-fit shadow-xl lg:sticky lg:top-8">
            <div className="bg-[#A6A6A6] rounded-t-2xl p-5 h-20 flex items-center text-white shadow-lg justify-between">
              <h2 className="text-[22px] font-light bg-[#A6A6A6]">{t("cartTotal")}</h2>
              <h2 className="text-[22px] font-bold bg-[#A6A6A6]">{t("amount")}</h2>
            </div>
            
            <div className="bg-white border border-t-0 border-[#EAEAEA] shadow-lg">
              <div className="flex justify-between px-5 py-4 border-b border-[#EAEAEA]">
                <span className="text-base font-normal text-[#3D3D3D]">{t("subtotal")}</span>
                <span className="text-lg font-semibold text-[#2F2F2F]">${subtotal || " --"}</span>
              </div>

              <div className="flex justify-between px-5 py-4 border-b border-[#EAEAEA]">
                <span className="text-base font-normal text-[#3D3D3D]">{t("discount")}</span>
                <span className="text-lg font-semibold text-[#2F2F2F]">${discount || " --"}</span>
              </div>
              
              <div className="flex justify-between px-5 py-4">
                <span className="text-base font-bold text-[#3D3D3D]">{t("total")}</span>
                <span className="text-lg font-bold text-[#1F1F1F]">${grandTotal || " --"}</span>
              </div>
            </div>
            
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-16 bg-black rounded-b-2xl text-white text-base font-medium hover:cursor-pointer hover:bg-white hover:text-black border hover:border-black transition-colors duration-200"
            >
              {t("checkout")}
            </button>
          </div>
        </div>
      </div>

      
      <p className="text-3xl font-bold sm:text-4xl">{t("youMayAlsoLike")}</p>
      <div
        id="products"
        className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 lg:gap-y-16"
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Basket;
