import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { toast } from "react-hot-toast";

const Home = () => {
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    if (selectedCategory === null) {
      // "All" seçildiyi zaman
      fetch(`https://dummyjson.com/products?skip=0`)
        .then((res) => res.json())
        .then((data) => {
          setTotal(data.total);
          setProducts(data.products);
          setPage(1);
          setSearchText("");
        });
    } else if (selectedCategory) {
      // Spesifik kategori seçildiyi zaman
      fetch(`https://dummyjson.com/products/category/${selectedCategory}`)
        .then((res) => res.json())
        .then((data) => {
          setTotal(data.total);
          setProducts(data.products);
          setPage(1);
          setSearchText("");
        });
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products?skip=${(page - 1) * 30}`)
      .then((res) => res.json())
      .then((data) => {
        setTotal(data.total);
        setProducts([...products, ...data.products]);
      });
  }, [page]);

  useEffect(() => {
    if (searchText.length > 3) {
      fetch(`https://dummyjson.com/products/search?q=${searchText}`)
        .then((res) => res.json())
        .then((data) => {
          setTotal(data.total);
          setProducts(data.products);
        });
    } else {
      fetch(`https://dummyjson.com/products?skip=0`)
        .then((res) => res.json())
        .then((data) => {
          setTotal(data.total);
          setProducts(data.products);
          setPage(1);
        });
    }
  }, [searchText]);
  return (
    <div>
      <div className="px-55 py-8">
        <h2 className="text-4xl font-bold text-[#3D3D3D]">
          Our Collection Of Products
        </h2>
        <div
          id="searchbar"
          className="flex shadow-md items-center justify-between h-14 w-full rounded-full pl-5 pr-2 py-2 border-2 border-[#00000026] my-8 transition-all duration-300 focus-within:border-black"
        >
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            type="text"
            placeholder="Search An Item"
            className="w-full h-full outline-none text-base font-normal text-black placeholder:text-[#5F5F5F]"
          />
          <button 
            onClick={() => {
              if (searchText.trim().length === 0) {
                toast.error("Input is empty!");
              }
            }}
            className="size-10 rounded-full flex justify-center items-center bg-[#666666] hover:bg-[#494949] transition-colors duration-300 ease-in-out hover:cursor-pointer"
          >
            <img src="/search.svg" alt="search" className="size-[14.25px]" />
          </button>
        </div>
        <p className="text-base font-bold text-[#414141]">
          Showing 1–{page * 30} of {total} item(s)
        </p>
        <p className="text-base font-normal text-[#949494]">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        {products.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-2xl font-semibold text-[#5e5e5e]">
              No products found
            </p>
          </div>
        ) : (
          <div id="products" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-8 gap-y-16 mt-8">
            {products.map((p) => (
              <ProductCard product={p} />
            ))}
          </div>
        )}
        <div className="flex items-center justify-center">
          <button
          className="bg-[#282828] py-4 px-6 hover:cursor-pointer rounded-full text-white text-xl font-semibold flex items-center gap-2 transition-transform duration-300 ease-out hover:scale-105 active:scale-95 mt-10"
            onClick={() => {
              setPage(page + 1);
              toast.success(`${page * 30} products loaded!`);
            }}
          >
            <span>
            Load More
            </span>
            <img src="/right.svg" alt="right" className="size-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;