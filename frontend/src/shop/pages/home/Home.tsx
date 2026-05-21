import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Heart,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";

interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  category: string;
  badge: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "អាវយឺត Cotton Premium",
    price: 15,
    rating: 4.8,
    category: "សម្លៀកបំពាក់",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "កាតាបស្ពាយ City Pack",
    price: 35.5,
    rating: 4.7,
    category: "កាតាប",
    badge: "Best",
    image:
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "ស្បែកជើងប៉ាតា Aero Knit",
    price: 59.99,
    rating: 4.9,
    category: "ស្បែកជើង",
    badge: "Hot",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "នាឡិកាដៃ Smartwatch",
    price: 89,
    rating: 4.6,
    category: "គ្រឿងអេឡិចត្រូនិច",
    badge: "Tech",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "កាសប៊្លូធូស Sonic Mini",
    price: 45,
    rating: 4.5,
    category: "គ្រឿងអេឡិចត្រូនិច",
    badge: "Sale",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "វ៉ែនតា Summer Shade",
    price: 20,
    rating: 4.4,
    category: "គ្រឿងលម្អកាយ",
    badge: "Fresh",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIES: string[] = [
  "ទាំងអស់",
  "សម្លៀកបំពាក់",
  "កាតាប",
  "ស្បែកជើង",
  "គ្រឿងអេឡិចត្រូនិច",
  "គ្រឿងលម្អកាយ",
];

export default function Home() {
  const [search, setSearch] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("ទាំងអស់");
  const [cartCount, setCartCount] = useState<number>(3);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "ទាំងអស់" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar cartCount={cartCount} />

      <Main>
        {/* Hero Section */}
        <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative min-h-105 overflow-hidden rounded-4xl bg-stone-950 p-8 text-white shadow-sm sm:p-10">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80"
              alt="Modern fashion shop"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />

            <div className="absolute inset-0 bg-linear-to-r from-stone-950 via-stone-950/70 to-stone-950/10" />

            <div className="relative flex h-full max-w-xl flex-col justify-between gap-12">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur-md">
                <Sparkles size={16} />
                New season drop
              </div>

              <div>
                <h1 className="max-w-lg text-4xl font-black leading-tight sm:text-6xl">
                  រកទិញស្ទាយថ្មី សម្រាប់ថ្ងៃធម្មតា
                </h1>

                <p className="mt-5 max-w-md text-base font-medium leading-7 text-white/78">
                  ជ្រើសរើសផលិតផលពេញនិយម មានរូបភាពច្បាស់
                  តម្លៃងាយមើល និងបទពិសោធន៍ទិញទំនិញស្រួលជាងមុន។
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-stone-950 transition hover:bg-stone-100">
                  Shop collection
                  <ArrowUpRight size={17} />
                </button>

                <div className="inline-flex items-center gap-2 rounded-2xl bg-white/12 px-5 py-3 text-sm font-bold backdrop-blur-md">
                  <Truck size={17} />
                  Free delivery over $50
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80"
                alt="Featured sneakers"
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <p className="text-xs font-black uppercase text-rose-500">
                  Trending now
                </p>

                <h2 className="mt-2 text-xl font-black">
                  Aero Knit Sneakers
                </h2>

                <p className="mt-2 text-sm font-medium text-stone-500">
                  Lightweight comfort for everyday city walks.
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-stone-500">
                    Today offer
                  </p>

                  <p className="mt-1 text-3xl font-black">
                    25% OFF
                  </p>
                </div>

                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                  <Sparkles size={24} />
                </div>
              </div>

              <p className="mt-4 text-sm font-medium leading-6 text-stone-500">
                Save on selected bags, eyewear, and tech accessories.
              </p>
            </div>
          </aside>
        </section>

        {/* Search */}
        <section className="mt-8 grid gap-4 rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              size={20}
            />

            <input
              type="text"
              placeholder="ស្វែងរកផលិតផល..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-13 w-full rounded-2xl border border-stone-200 bg-stone-50 pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-stone-400 focus:bg-white"
            />
          </div>

          <button className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white px-5 text-sm font-black text-stone-700 transition hover:border-stone-300">
            <SlidersHorizontal size={18} />
            Filter
          </button>
        </section>

        {/* Categories */}
        <section className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`h-11 rounded-2xl border px-5 text-sm font-black whitespace-nowrap transition ${
                selectedCategory === category
                  ? "border-stone-950 bg-stone-950 text-white"
                  : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
              }`}
            >
              {category}
            </button>
          ))}
        </section>

        {/* Products */}
        <section className="mt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase text-stone-400">
                Featured products
              </p>

              <h2 className="mt-1 text-2xl font-black text-stone-950">
                សម្រាប់អ្នកថ្ងៃនេះ
              </h2>
            </div>

            <p className="text-sm font-bold text-stone-500">
              {filteredProducts.length} items
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-4/5 overflow-hidden bg-stone-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-stone-700 backdrop-blur">
                      {product.badge}
                    </div>

                    <button className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-stone-700 backdrop-blur transition hover:bg-rose-500 hover:text-white">
                      <Heart size={18} />
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-black text-stone-400">
                        {product.category}
                      </p>

                      <span className="inline-flex items-center gap-1 text-xs font-black text-amber-600">
                        <Star size={14} fill="currentColor" />
                        {product.rating}
                      </span>
                    </div>

                    <h3 className="mt-2 min-h-12 text-base font-black leading-6 text-stone-950">
                      {product.name}
                    </h3>

                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-2xl font-black text-stone-950">
                        ${product.price.toFixed(2)}
                      </p>

                      <div className="flex items-center rounded-2xl bg-stone-950 text-white">
                        <button
                          onClick={() =>
                            setCartCount(Math.max(0, cartCount - 1))
                          }
                          className="grid h-10 w-10 place-items-center rounded-l-2xl transition hover:bg-stone-800"
                        >
                          <Minus size={16} />
                        </button>

                        <button
                          onClick={() =>
                            setCartCount(cartCount + 1)
                          }
                          className="grid h-10 w-10 place-items-center rounded-r-2xl transition hover:bg-stone-800"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-stone-300 bg-white p-12 text-center">
              <Search
                className="mx-auto text-stone-300"
                size={40}
              />

              <p className="mt-4 text-base font-black text-stone-700">
                មិនមានផលិតផលដែលអ្នកកំពុងស្វែងរកទេ
              </p>
            </div>
          )}
        </section>
      </Main>

      <Footer />
    </div>
  );
}