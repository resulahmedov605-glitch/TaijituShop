import { Link } from "react-router";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col gap-y-3 rounded-2xl p-2 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-90 w-full overflow-hidden rounded-[14px] bg-[#A6A6A6] hover:bg-[#8c8c8c] transition-colors duration-300">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3 shadow-lg"
        />
      </div>
      <p className="text-[22px] font-normal text-[#404040] transition-colors duration-300 group-hover:text-[#1f1f1f]">
        {product.title}
      </p>
      <div className="flex items-center justify-between">
        <p className="transition-colors duration-300 group-hover:text-black">
          ${product.price.toFixed(2)}
        </p>
        <button className="rounded-full p-1 transition-transform duration-300 ease-out hover:scale-110 hover:rotate-90 active:scale-95">
          <img
            src="/plus.svg"
            alt="plus"
            className="size-6 transition-transform duration-300"
          />
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
