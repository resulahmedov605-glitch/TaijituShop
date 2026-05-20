import { Link } from "react-router";
import { toast } from "react-hot-toast";

const CART_STORAGE_KEY = "taijitu_cart";

const ProductCard = ({ product }) => {
  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const existingCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    const existingItem = existingCart.find((item) => item.id === product.id);

    let nextCart;
    if (existingItem) {
      nextCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: Math.min(99, (item.quantity || 1) + 1) }
          : item
      );
      toast.success(`"${product.title}" - quantity increased! 📦`);
    } else {
      nextCart = [
        ...existingCart,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          quantity: 1,
        },
      ];
      toast.success(`"${product.title}" - added to basket! 🛒`);
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col gap-y-3 rounded-2xl p-2 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-64 w-full overflow-hidden rounded-[14px] bg-linear-to-tl from-[#cecece] to-[#797979] transition-colors duration-300 hover:from-[#6b6b6b] hover:to-[#cecece] sm:h-80 lg:h-90">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3 shadow-lg"
        />
      </div>
      <p className="text-[18px] font-normal text-[#404040] transition-colors duration-300 group-hover:text-[#1f1f1f] sm:text-[22px]">
        {product.title}
      </p>
      <p className="text-[14px] font-normal text-[#6b6b6b] transition-colors duration-300 group-hover:text-[#343434] sm:text-[17px]">
        {product.description.length > 130
          ? product.description.substring(0, 130) + "..."
          : product.description}
      </p>
      <div className="flex items-center justify-between">
        <p className="text-[16px] font-semibold text-[#5a5a5a] transition-colors duration-300 group-hover:text-[#000000] sm:text-[18px]">
          ${product.price.toFixed(2)}
        </p>
        <button
          type="button"
          onClick={handleAddToCart}
          className="rounded-full p-1 transition-all duration-300 ease-out hover:cursor-pointer hover:scale-115 hover:rotate-90 active:scale-95"
          style={{
            boxShadow: "var(--shadow)"
          }}
          onMouseEnter={(e) => e.currentTarget.style.setProperty('--shadow', '0px 0px 10px rgba(0, 0, 0, 0.14)')}
          onMouseLeave={(e) => e.currentTarget.style.setProperty('--shadow', 'none')}
        >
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
