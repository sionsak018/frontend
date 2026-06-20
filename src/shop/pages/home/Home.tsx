import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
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
import useProducts from "../../../admin/pages/products/useProducts";
import useCategories from "../../../admin/pages/categories/useCategories";
import { useCart } from "../../../context/CartContext";
import AutoSlider from "../../components/AutoSlider";
import { useTranslation } from "react-i18next";
import ProductCard from "../../components/ProductCard";

export default function Home() {
  const { products, loading } = useProducts();
  const { categories: dynamicCategories } = useCategories();
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("all");
  const { addToCart } = useCart();

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const categories = useMemo(() => {
    const isKm = i18n.language === "km";
    const base = [{ name: t('common.all'), value: "all" }];
    const dynamic = dynamicCategories.map(cat => ({
      name: isKm && cat.name_km ? cat.name_km : cat.name,
      value: cat.name
    }));
    return [...base, ...dynamic];
  }, [t, dynamicCategories, i18n.language]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory, products]);

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />

      <Main>
        {/* Hero Section */}
        <section className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <AutoSlider />

          {/* Sidebar */}
          <aside className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="group relative overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-sm transition-all duration-500 hover:shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80"
                alt="Featured sneakers"
                className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="p-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-rose-500">
                    {t('shop.trending')}
                  </p>
                </div>

                <h2 className="mt-2 text-xl font-black text-stone-950">
                  Aero Knit Sneakers
                </h2>

                <p className="mt-2 text-sm font-medium leading-relaxed text-stone-500">
                  Lightweight comfort for everyday city walks.
                </p>

                <button className="mt-4 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-stone-950 transition hover:gap-3">
                  View Story <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-stone-950 p-7 shadow-sm transition-all duration-500 hover:shadow-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/50">
                    {t('shop.today_offer')}
                  </p>

                  <p className="mt-1 text-4xl font-black text-white">
                    25% OFF
                  </p>
                </div>

                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-white backdrop-blur-xl">
                  <Sparkles size={24} />
                </div>
              </div>

              <p className="relative mt-4 text-sm font-medium leading-relaxed text-white/60">
                Save on selected bags, eyewear, and tech accessories.
              </p>

              <button className="relative mt-6 rounded-xl bg-white px-5 py-2.5 text-xs font-black text-stone-950 transition hover:bg-stone-100">
                Claim Reward
              </button>
            </div>
          </aside>
        </section>

        {/* Search & Filter */}
        <section className="mt-12 grid gap-4 rounded-[40px] border border-stone-200/60 bg-white p-5 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="relative group">
            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-400 transition-colors group-focus-within:text-stone-950"
              size={20}
            />

            <input
              type="text"
              placeholder={t('common.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-14 w-full rounded-[28px] border border-transparent bg-stone-50 pl-16 pr-8 text-sm font-bold text-stone-950 outline-none transition-all focus:bg-white focus:ring-4 focus:ring-stone-950/5"
            />
          </div>

          <button className="inline-flex h-14 items-center justify-center gap-3 rounded-[28px] border border-stone-200 bg-white px-10 text-sm font-black text-stone-700 transition-all hover:border-stone-950 hover:text-stone-950 active:scale-95">
            <SlidersHorizontal size={18} />
            {t('common.filter')}
          </button>
        </section>

        {/* Categories */}
        <section className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`h-12 rounded-[20px] border px-7 text-sm font-black whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category.value
                  ? "border-stone-950 bg-stone-950 text-white shadow-lg shadow-stone-950/20"
                  : "border-stone-200 bg-white text-stone-500 hover:border-stone-300 hover:text-stone-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </section>

        {/* Products */}
        <section className="mt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase text-stone-400">
                {t('shop.featured_products')}
              </p>

              <h2 className="mt-1 text-2xl font-black text-stone-950">
                {t('shop.for_you_today')}
              </h2>
            </div>

            <p className="text-sm font-bold text-stone-500">
              {filteredProducts.length} {t('shop.items')}
            </p>
          </div>

          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-stone-950"></div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-stone-300 bg-white p-12 text-center">
              <Search
                className="mx-auto text-stone-300"
                size={40}
              />

              <p className="mt-4 text-base font-black text-stone-700">
                {t('shop.no_products')}
              </p>
            </div>
          )}
        </section>
      </Main>

      <Footer />
    </div>
  );
}
