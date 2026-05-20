import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import useHeaderStore from "../stores/headerStore";

const CART_STORAGE_KEY = "taijitu_cart";

const formatPrice = (price) => `$${Number(price || 0).toFixed(2)}`;

const MainButton = ({ children, to, onClick }) => {
  const className =
    "group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#282828] bg-[#282828] px-6 text-base font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#282828] active:scale-95";

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={className}>
        {children}
        <img src="/right.svg" alt="" className="size-5 brightness-0 invert group-hover:invert-0" />
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
      <img src="/right.svg" alt="" className="size-5 brightness-0 invert group-hover:invert-0" />
    </button>
  );
};

const SectionHeading = ({ title, text, centered = false, action }) => (
  <div
    className={`flex w-full gap-8 ${
      centered
        ? "mx-auto max-w-3xl flex-col items-center text-center"
        : "flex-col justify-between lg:flex-row lg:items-start"
    }`}
  >
    <h2 className="text-[30px] font-bold leading-tight text-[#3D3D3D] sm:text-[36px]">
      {title}
    </h2>
    <div
      className={`flex flex-col gap-5 ${
        centered ? "items-center" : "max-w-xl items-start lg:items-end"
      }`}
    >
      {text && (
        <p
          className={`text-base leading-[1.7] text-[#666666] ${
            centered ? "max-w-2xl" : "lg:text-left"
          }`}
        >
          {text}
        </p>
      )}
      {action}
    </div>
  </div>
);

const ProductSkeleton = () => (
  <article className="flex flex-col gap-3">
    <div className="h-[260px] animate-pulse rounded-[14px] bg-[#A6A6A6] sm:h-[320px]" />
    <div className="mx-auto h-5 w-44 animate-pulse rounded-full bg-[#D9D9D9]" />
    <div className="mx-auto h-4 w-32 animate-pulse rounded-full bg-[#E4E4E4]" />
  </article>
);

const HomeProductCard = ({ product, onAddToCart }) => {
  if (!product) return <ProductSkeleton />;

  const discount = Math.max(8, Math.round(product.discountPercentage || 12));
  const previousPrice = product.price / (1 - discount / 100);

  return (
    <article className="group flex flex-col gap-3">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-[260px] overflow-hidden rounded-[14px] bg-[#A6A6A6] transition-all duration-300 group-hover:bg-[#8F8F8F] sm:h-[320px] xl:h-[360px]">
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#3D3D3D] px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="flex flex-col items-center gap-2 text-center">
        <Link
          to={`/products/${product.id}`}
          className="max-w-full truncate text-[18px] font-normal text-[#404040] transition-colors duration-300 hover:text-black sm:text-[20px]"
        >
          {product.title}
        </Link>
        <div className="flex w-full items-center justify-center gap-4">
          <div className="flex items-center gap-1 text-sm">
            <span className="text-[#404040] line-through">
              {formatPrice(previousPrice)}
            </span>
            <span className="font-semibold text-black">
              {formatPrice(product.price)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-full p-1 transition-all duration-300 hover:scale-110 hover:shadow-md active:scale-95"
            aria-label={`Add ${product.title} to cart`}
          >
            <img src="/plus.svg" alt="" className="size-6" />
          </button>
        </div>
      </div>
    </article>
  );
};

const CategoryTile = ({ title, image, slug, tall = false, onClick }) => (
  <button
    type="button"
    onClick={() => onClick(slug)}
    className={`group relative w-full overflow-hidden rounded-[14px] bg-[#A6A6A6] text-left transition-all duration-300 hover:-translate-y-1 hover:bg-[#8F8F8F] hover:shadow-xl ${
      tall ? "min-h-[420px] lg:min-h-[513px]" : "min-h-[230px] lg:min-h-[240px]"
    }`}
  >
    {image && (
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-contain p-8 opacity-75 transition-transform duration-500 group-hover:scale-105"
      />
    )}
    <span className="absolute inset-0 bg-linear-to-t from-black/45 via-black/5 to-transparent" />
    <span className="absolute bottom-5 left-5 pr-5 text-[20px] font-normal text-white sm:text-[22px]">
      {title}
    </span>
  </button>
);

const BlogCard = ({ post }) => (
  <article className="group flex flex-col gap-6">
    <div className="h-[260px] overflow-hidden rounded-[14px] bg-[#A6A6A6]">
      {post.image && (
        <img
          src={post.image}
          alt=""
          className="h-full w-full object-contain p-8 opacity-80 transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 text-sm text-[#404040]">
        <span className="size-7 rounded-full bg-[#A6A6A6]" />
        <span>{post.author}</span>
        <span className="size-1.5 rounded-full bg-[#A6A6A6]" />
        <span>{post.date}</span>
      </div>
      <h3 className="text-[20px] leading-[1.5] text-[#404040]">
        {post.title}
      </h3>
    </div>
  </article>
);

const FaqItem = ({ item, isOpen, onClick }) => (
  <div className="rounded-[4px] border border-[#AAAAAA] bg-white">
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[18px] font-light leading-7 text-[#222222]"
      aria-expanded={isOpen}
    >
      <span>{item.question}</span>
      <span className="text-2xl leading-none">{isOpen ? "-" : "+"}</span>
    </button>
    {isOpen && (
      <p className="px-6 pb-6 text-base leading-[1.7] text-[#666666]">
        {item.answer}
      </p>
    )}
  </div>
);

const MainPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setSelectedCategory } = useHeaderStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchJson = async (url) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Unable to load products");
      return response.json();
    };

    Promise.all([
      fetchJson("https://dummyjson.com/products/category/furniture?limit=8"),
      fetchJson("https://dummyjson.com/products?limit=12&skip=8"),
    ])
      .then(([featuredData, popularData]) => {
        if (!isMounted) return;
        setFeaturedProducts(featuredData.products || []);
        setPopularProducts(popularData.products || []);
      })
      .catch(() => {
        if (isMounted) {
          toast.error(t("mainProductsLoadError"));
        }
      });

    return () => {
      isMounted = false;
    };
  }, [t]);

  const allProducts = useMemo(
    () => [...featuredProducts, ...popularProducts],
    [featuredProducts, popularProducts],
  );

  const categoryTiles = [
    {
      title: t("mainBedroomFurniture"),
      slug: "furniture",
      image: featuredProducts[0]?.thumbnail || allProducts[0]?.thumbnail,
      tall: true,
    },
    {
      title: t("mainLivingRoomFurniture"),
      slug: "home-decoration",
      image: popularProducts[1]?.thumbnail || allProducts[1]?.thumbnail,
    },
    {
      title: t("mainDiningRoomFurniture"),
      slug: "kitchen-accessories",
      image: popularProducts[2]?.thumbnail || allProducts[2]?.thumbnail,
    },
    {
      title: t("mainSofaSets"),
      slug: "furniture",
      image: featuredProducts[2]?.thumbnail || allProducts[3]?.thumbnail,
      tall: true,
    },
  ];

  const blogPosts = [
    {
      author: "Oliver Bennett",
      date: "18 Jan 2026",
      title: t("mainBlogTitle1"),
      image: allProducts[5]?.thumbnail,
    },
    {
      author: "Mia Carter",
      date: "24 Jan 2026",
      title: t("mainBlogTitle2"),
      image: allProducts[6]?.thumbnail,
    },
    {
      author: "Noah Collins",
      date: "02 Feb 2026",
      title: t("mainBlogTitle3"),
      image: allProducts[7]?.thumbnail,
    },
  ];

  const faqs = [
    {
      question: t("mainFaqQuestion1"),
      answer: t("mainFaqAnswer1"),
    },
    {
      question: t("mainFaqQuestion2"),
      answer: t("mainFaqAnswer2"),
    },
    {
      question: t("mainFaqQuestion3"),
      answer: t("mainFaqAnswer3"),
    },
    {
      question: t("mainFaqQuestion4"),
      answer: t("mainFaqAnswer4"),
    },
  ];

  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || "[]",
    );
    const existingItem = existingCart.find((item) => item.id === product.id);

    const nextCart = existingItem
      ? existingCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(99, (item.quantity || 1) + 1) }
            : item,
        )
      : [
          ...existingCart,
          {
            id: product.id,
            title: product.title,
            thumbnail: product.thumbnail,
            price: product.price,
            quantity: 1,
          },
        ];

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cart-updated"));
    toast.success(
      existingItem
        ? t("mainQuantityIncreased", { name: product.title })
        : t("mainAddedToCart", { name: product.title }),
    );
  };

  const handleCategoryClick = (slug) => {
    setSelectedCategory(slug);
    navigate("/products");
  };

  const handleViewAll = () => {
    setSelectedCategory(null);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchValue.trim();

    if (!query) {
      toast.error(t("inputError"));
      return;
    }

    setSelectedCategory(null);
    navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative flex min-h-[620px] items-center justify-center bg-[#666666] px-6 py-24 text-white">
        <div className="absolute inset-0 overflow-hidden opacity-25">
          {allProducts.slice(0, 3).map((product, index) => (
            <img
              key={product.id}
              src={product.thumbnail}
              alt=""
              className={`absolute hidden max-h-64 object-contain p-8 md:block ${
                index === 0
                  ? "left-8 top-16 w-72"
                  : index === 1
                    ? "bottom-8 right-12 w-80"
                    : "bottom-20 left-24 w-60"
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
          <h1 className="max-w-[797px] text-[36px] font-bold leading-tight sm:text-[45px]">
            {t("mainHeroTitle")}
          </h1>
          <p className="mt-7 max-w-[650px] text-base leading-[1.7] text-[#CECCCC]">
            {t("mainHeroText")}
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-9 flex h-14 w-full max-w-[344px] items-center justify-between rounded-full border border-white/60 bg-black/15 py-2 pl-5 pr-2 backdrop-blur-md transition-all duration-300 focus-within:border-white focus-within:bg-black/25"
          >
            <input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-[#CECCCC]"
            />
            <button
              type="submit"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#282828] transition-colors duration-300 hover:bg-black"
              aria-label={t("searchPlaceholder")}
            >
              <img src="/search.svg" alt="" className="size-[18px]" />
            </button>
          </form>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[150px] px-6 py-[99px] sm:px-10 lg:px-[100px]">
        <section className="flex flex-col gap-9">
          <SectionHeading
            title={t("mainFeaturedProducts")}
            text={t("mainFeaturedText")}
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <HomeProductCard
                key={featuredProducts[index]?.id || index}
                product={featuredProducts[index]}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-[68px]">
          <SectionHeading
            centered
            title={t("mainCategoriesTitle")}
            text={t("mainCategoriesText")}
          />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <CategoryTile {...categoryTiles[0]} onClick={handleCategoryClick} />
            <div className="flex flex-col gap-8">
              <CategoryTile {...categoryTiles[1]} onClick={handleCategoryClick} />
              <CategoryTile {...categoryTiles[2]} onClick={handleCategoryClick} />
            </div>
            <CategoryTile {...categoryTiles[3]} onClick={handleCategoryClick} />
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeading
            title={t("mainPopularProducts")}
            text={t("mainPopularText")}
            action={
              <MainButton to="/products" onClick={handleViewAll}>
                {t("mainViewAll")}
              </MainButton>
            }
          />
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
              <HomeProductCard
                key={popularProducts[index]?.id || `popular-${index}`}
                product={popularProducts[index]}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </div>

      <section className="bg-[#666666] px-6 py-24 text-white sm:px-10 lg:px-[110px] lg:py-[130px]">
        <div className="mx-auto grid max-w-[1220px] gap-14 lg:grid-cols-[456px_1fr] lg:items-start lg:justify-between">
          <div className="flex flex-col items-start gap-8">
            <h2 className="max-w-[456px] text-[32px] font-bold leading-tight sm:text-[36px] sm:leading-[48px]">
              {t("mainUniqueTitle")}
            </h2>
            <MainButton to="/products" onClick={handleViewAll}>
              {t("mainReadMore")}
            </MainButton>
          </div>

          <div className="flex max-w-[616px] flex-col gap-8">
            <p className="text-base leading-[1.7] text-white">
              {t("mainUniqueText")}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <strong className="text-[48px] leading-tight">99%</strong>
                <p className="text-base leading-[1.7]">
                  {t("mainMetricOneText")}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <strong className="text-[48px] leading-tight">100%</strong>
                <p className="text-base leading-[1.7]">
                  {t("mainMetricTwoText")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[150px] px-6 py-[150px] sm:px-10 lg:px-[100px]">
        <section className="flex flex-col gap-[60px]">
          <SectionHeading
            title={t("mainLatestOngoings")}
            text={t("mainLatestText")}
            action={
              <MainButton to="/blog">
                {t("mainReadAllBlogs")}
              </MainButton>
            }
          />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.title} post={post} />
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[521px_1fr] lg:items-start">
          <div className="flex flex-col items-start gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-tight text-[#3D3D3D] sm:text-[36px]">
                {t("mainFaqTitle")}
              </h2>
              <p className="max-w-[521px] text-base leading-[1.7] text-[#666666]">
                {t("mainFaqText")}
              </p>
            </div>
            <MainButton to="/contact">
              {t("mainAskQuestion")}
            </MainButton>
          </div>

          <div className="flex flex-col gap-5">
            {faqs.map((item, index) => (
              <FaqItem
                key={item.question}
                item={item}
                isOpen={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default MainPage;
