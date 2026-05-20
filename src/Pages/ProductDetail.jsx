import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedStars, setSelectedStars] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [similarProducts, setSimilarProducts] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.images[0]);
        if (localStorage.getItem(`product-${data.id}-rating`)) {
          setSelectedStars(
            parseInt(localStorage.getItem(`product-${data.id}-rating`)),
          );
        }
      });
  }, [id]);

  useEffect(() => {
    if (product && selectedStars > 0) {
      localStorage.setItem(`product-${product.id}-rating`, selectedStars);
    }
  }, [selectedStars, product]);

  useEffect(() => {
    if (product && product.category) {
      fetch(`https://dummyjson.com/products/category/${product.category}`)
        .then((res) => res.json())
        .then((data) => {
          // Cari məhsulu istisna et
          const filtered = data.products.filter((p) => p.id !== product.id);
          // İlk 4 məhsulu al
          setSimilarProducts(filtered.slice(0, 4));
        });
    }
  }, [product]);

  const handleAddToCart = () => {
    const CART_STORAGE_KEY = "taijitu_cart";
    const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    
    const existingItem = storedCart.find((item) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + quantity;
    } else {
      storedCart.push({ ...product, quantity });
    }
    
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(storedCart));
    toast.success(`"${product.title}" - added to cart!`);
  };

  return (
    <>
      <div className="mx-auto max-w-750 px-4 sm:px-6 lg:px-25">
        {product && (
          <div className="w-full py-8">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-normal text-[#7B7B7B]">
              {t("productListing") || "Product Listing"}{" "}
              <img className="size-4" src="/Vector.svg" alt="" />{" "}
              <span className="text-[#414141]">{product.title}</span>
            </p>
            <div className="mt-5 flex w-full flex-col items-start gap-10 xl:flex-row xl:gap-x-17.75">
              <div id="images" className="flex w-full flex-col-reverse gap-5 sm:flex-row sm:items-stretch sm:gap-x-8">
                <div className="flex gap-4 overflow-x-auto pb-2 sm:flex-col sm:gap-y-5.5 sm:overflow-visible sm:pb-0">
                  {product.images.map((image, index) => (
                    <div
                      key={index}
                      className={`h-24 w-24 shrink-0 rounded-sm bg-[#A6A6A6] hover:cursor-pointer sm:h-48.5 sm:w-35.25
                      ${
                        selectedImage === image
                          ? "border-2 shadow-lg border-[#000000] transition-all duration-300 ease-in-out"
                          : ""
                      }
                      `}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img
                        src={image}
                        alt={`product-${index}`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                  ))}
                </div>
                <div className="min-h-[320px] w-full rounded-lg border border-[#848484] bg-[#A6A6A6] sm:min-h-[520px] xl:max-w-227.5 xl:self-stretch">
                  <img
                    src={selectedImage}
                    alt="product"
                    className="h-full w-full rounded-lg object-contain shadow-2xl"
                  />
                </div>
              </div>
              <div className="w-full">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[24px] font-bold text-[#2D2D2D] sm:text-[26px]">
                    {product.title}
                  </p>
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className="hover:cursor-pointer transition-all duration-300 hover:scale-110"
                  >
                    <img
                      src={isLiked ? "/HeartFilled.svg" : "/HeartEmpty.svg"}
                      alt="heart"
                      className="size-8"
                    />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="text-[26px] font-normal text-[#414141] sm:text-[30px]">
                    ${product.price.toFixed(2)}
                  </p>
                  <span className="mb-2.5 select-none text-[35px] font-extralight">
                    |
                  </span>
                  <div className="flex items-center gap-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        className="text-2xl leading-none hover:cursor-pointer"
                        onClick={() => setSelectedStars(star)}
                      >
                        {star <= selectedStars ? "\u2605" : "\u2606"}
                      </button>
                    ))}
                    <span className="text-sm text-[#7B7B7B] ml-1">
                      ({selectedStars}/5)
                    </span>
                  </div>
                </div>
                <hr className="mb-8 mt-7 w-full border-t-2 rounded-2xl border-[#DDDDDD]" />
                <p className="text-[16px] font-normal text-[#414141]">
                  {product.description}
                </p>
                <p className="text-[16px] font-normal mt-3.5 text-[#414141]">
                  <span className="font-semibold">
                    <span className="font-bold text-xl">·</span> {t("categoryLabel") || "Category: "}{" "}
                  </span>{" "}
                  {product.category.charAt(0).toUpperCase() +
                    product.category.slice(1)}
                </p>
                <div className="mt-10.5 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-12.25 w-full items-center justify-between rounded-full border border-[#D7D7D7] px-6 py-4 text-[18px] font-bold text-[#414141] sm:w-[35%] xl:w-[25%]">
                    <button
                      className={`text-2xl select-none transition-transform duration-50 ease-in-out ${
                        quantity === 1
                          ? "opacity-30 cursor-not-allowed"
                          : "hover:cursor-pointer hover:active:scale-85"
                      }`}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity === 1}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000000"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-minus-icon lucide-minus"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    </button>
                    <span className="text-xl">{quantity}</span>
                    <button
                      className="hover:cursor-pointer text-2xl select-none hover:active:scale-85 transition-transform duration-50 ease-in-out"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000000"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-plus-icon lucide-plus"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                    </button>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    className="flex h-12.25 w-full items-center justify-center rounded-full border bg-[#282828] px-6 py-4 text-[18px] font-bold text-white transition-all duration-300 ease-in-out hover:border-[#282828] hover:bg-white hover:text-[#282828] hover:cursor-pointer sm:w-[65%] xl:w-[75%]"
                  >
                    <span>{t("addToCart") || "Add to Cart"}</span>
                  </button>
                </div>
                <button className="hover:cursor-pointer flex mt-4 lg:mt-6 items-center justify-center text-[18px] font-bold w-full h-12.25 rounded-full text-[#282828] border border-[#282828] hover:bg-[#282828] hover:text-white py-4 px-6 transition-all duration-300 ease-in-out">
                  <span>{t("buyNow") || "Buy Now"}</span>
                </button>

                <div className="flex items-center justify-between mt-6">
                  <p className="text-[18px] font-bold text-[#414141]">{t("totalLabel") || "Total:"}</p>
                  <p className="text-[18px] font-bold text-[#414141]">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
                <hr className="mt-8.5 -mb-7 max-w-md border-t-2 border-[#DDDDDD]" />
                <div className="mt-10 flex flex-col gap-y-4">
                  <div className="flex items-center gap-x-4">
                    <img className="size-7" src="/group.svg" alt="" />
                    <p className="text-[#424242]">
                      {t('aboutCompany') || "Free worldwide shipping on all orders over $100"}
                    </p>
                  </div>

                  <div className="flex items-center gap-x-4">
                    <img className="size-7" src="/3d-rotate.svg" alt="" />
                    <p className="text-[#424242]">
                      {t("shippingAndReturns1") || "Delivers in: 3-7 Working Days"}
                      <span className="font-semibold underline ml-1">
                        {t('shippingAndReturns') || "Shipping & Returns"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 h-fit w-full bg-[#F8F8F8] px-4 py-10 sm:px-8 lg:px-25 lg:py-20">
              <div className="flex items-center text-[24px] sm:text-[30px] lg:text-3xl">
                <p className="text-[#696969]">
                  {t("description") || "Description"}{" "}
                  <span className="pl-2 pr-4 text-[36px] font-extralight sm:text-[44px]">
                    |
                  </span>
                  <span className="font-bold text-[#696969]">{t("reviews") || "Reviews"}</span>
                </p>
              </div>

              <div className="mt-10 flex flex-col">
                <div className="rounded-xl border border-[#D3D3D3] p-4 sm:p-6">
                  <div className="flex items-start gap-x-4">
                    <div className="bg-[#D9D9D9] rounded-full size-15 lg:size-16 shrink-0"></div>

                    <div className="flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4">
                        <p className="text-[#3D3D3D] text-[18px] lg:text-[20px] font-medium">
                          Mike Johnson
                        </p>

                        {product.rating > 0 && (
                          <div className="flex items-center gap-x-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span
                                key={star}
                                className="text-xl lg:text-2xl leading-none select-none"
                              >
                                {star <= Math.round(product.rating)
                                  ? "\u2605"
                                  : "\u2606"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-[#949494] text-[16px] lg:text-[18px] font-normal mt-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Diam nisi, cras neque, lorem vel vulputate vitae
                        aliquam. Pretium tristique nisi, ut commodo fames.
                        Porttitor et sagittis egestas vitae metus, odio
                        tristique amet, duis. Nunc tortor elit aliquet quis in
                        mauris.
                      </p>

                      <div className="flex items-center gap-x-4 mt-6">
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("like") || "Like"}
                        </button>
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("reply") || "Reply"}
                        </button>
                        <span className="text-[#7B7B7B] text-[16px] lg:text-[18px]">
                          10m
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col">
                <div className="rounded-xl border border-[#D3D3D3] p-4 sm:p-6">
                  <div className="flex items-start gap-x-4">
                    <div className="bg-[#D9D9D9] rounded-full size-15 lg:size-16 shrink-0"></div>

                    <div className="flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4">
                        <p className="text-[#3D3D3D] text-[18px] lg:text-[20px] font-medium">
                          Sarah Williams
                        </p>

                        {product.rating > 0 && (
                          <div className="flex items-center gap-x-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span
                                key={star}
                                className="text-xl lg:text-2xl leading-none select-none"
                              >
                                {star <= Math.round(product.rating)
                                  ? "\u2605"
                                  : "\u2606"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-[#949494] text-[16px] lg:text-[18px] font-normal mt-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Diam nisi, cras neque, lorem vel vulputate vitae
                        aliquam. Pretium tristique nisi, ut commodo fames.
                        Porttitor et sagittis egestas vitae metus, odio
                        tristique amet, duis. Nunc tortor elit aliquet quis in
                        mauris.
                      </p>

                      <div className="flex items-center gap-x-4 mt-6">
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("like") || "Like"}
                        </button>
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("reply") || "Reply"}
                        </button>
                        <span className="text-[#7B7B7B] text-[16px] lg:text-[18px]">
                          5m
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col">
                <div className="rounded-xl border border-[#D3D3D3] p-4 sm:p-6">
                  <div className="flex items-start gap-x-4">
                    <div className="bg-[#D9D9D9] rounded-full size-15 lg:size-16 shrink-0"></div>

                    <div className="flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4">
                        <p className="text-[#3D3D3D] text-[18px] lg:text-[20px] font-medium">
                          Emily Davis
                        </p>

                        {product.rating > 0 && (
                          <div className="flex items-center gap-x-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span
                                key={star}
                                className="text-xl lg:text-2xl leading-none select-none"
                              >
                                {star <= Math.round(product.rating)
                                  ? "\u2605"
                                  : "\u2606"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-[#949494] text-[16px] lg:text-[18px] font-normal mt-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Diam nisi, cras neque, lorem vel vulputate vitae
                        aliquam. Pretium tristique nisi, ut commodo fames.
                        Porttitor et sagittis egestas vitae metus, odio
                        tristique amet, duis. Nunc tortor elit aliquet quis in
                        mauris.
                      </p>

                      <div className="flex items-center gap-x-4 mt-6">
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("like") || "Like"}
                        </button>
                        <button className="text-[#414141] font-semibold text-[17px] lg:text-[18px] hover:scale-105 transition-all duration-200 hover:cursor-pointer">
                          {t("reply") || "Reply"}
                        </button>
                        <span className="text-[#7B7B7B] text-[16px] lg:text-[18px]">
                          25m
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col rounded-xl bg-[#F2F2F2] p-4 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-x-4">
                  <div className="size-15 shrink-0 rounded-full bg-[#D9D9D9] lg:size-16"></div>

                  <div className="flex-1">
                    <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <p className="text-[#3D3D3D] text-[16px] lg:text-[18px] font-medium mb-2">
                          {t("yourName") || "Your Name:"}
                        </p>
                        <input
                          placeholder="John Doe"
                          className="border border-[#D3D3D3] rounded-full px-5 py-3 w-full text-[15px] lg:text-[16px] focus:outline-none focus:border-[#414141] transition-all duration-300 ease-in-out focus:shadow-lg"
                          type="text"
                        />
                      </div>
                      <div>
                        <p className="text-[#3D3D3D] text-[16px] lg:text-[18px] font-medium mb-2">
                          {t("yourEmail") || "Your Email:"}
                        </p>
                        <input
                          placeholder="person@gmail.com"
                          className="border border-[#D3D3D3] rounded-full px-5 py-3 w-full text-[15px] lg:text-[16px] focus:outline-none focus:border-[#414141] transition-all duration-300 ease-in-out focus:shadow-lg"
                          type="email"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <textarea
                        placeholder="Write your review..."
                        className="border border-[#D3D3D3] rounded-3xl px-5 py-4 w-full text-[15px] lg:text-[16px] focus:outline-none focus:border-[#414141] resize-none transition-all duration-300 ease-in-out focus:shadow-lg"
                        rows="6"
                      ></textarea>
                    </div>

                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-x-3">
                        <p className="text-[#3D3D3D] text-[16px] lg:text-[18px] font-medium">
                          {t("yourRatings") || "Your Ratings:"}
                        </p>
                        <div className="flex items-center gap-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              className="text-xl lg:text-2xl leading-none hover:cursor-pointer transition-transform duration-200 hover:scale-110"
                              onClick={() => setSelectedStars(star)}
                            >
                              {star <= selectedStars ? "\u2605" : "\u2606"}
                            </button>
                          ))}

                          <span className="text-[#7B7B7B] text-[16px] lg:text-[18px] ml-2 select-none">
                            {selectedStars} / 5
                          </span>
                        </div>
                      </div>

                      <button className="flex items-center justify-center gap-x-2 rounded-full border bg-[#282828] px-8 py-3 font-bold text-white transition-all duration-300 hover:border-[#282828] hover:bg-white hover:text-[#282828] hover:cursor-pointer">
                        <span>{t("postReview") || "Post Review"}</span>
                        <span className="text-lg">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-24 lg:mt-42">
              <p className="mb-8 text-[30px] font-bold text-[#3D3D3D] sm:text-[36px]">
                {t("similarProducts") || "Similar Products"}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {similarProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
