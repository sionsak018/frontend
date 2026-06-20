import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";
import useProducts from "../../../admin/pages/products/useProducts";
import { useTranslation } from "react-i18next";
import { ArrowRight, LayoutGrid } from "lucide-react";

export default function Collections() {
  const { products, loading } = useProducts();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const collections = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    return cats.map(cat => ({
      name: cat,
      count: products.filter(p => p.category === cat).length,
      image: products.find(p => p.category === cat)?.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80"
    }));
  }, [products]);

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />
      <Main>
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-xs font-black uppercase tracking-widest text-white mb-4">
            <LayoutGrid size={14} />
            {t("shop.collections")}
          </div>
          <h1 className="text-4xl font-black sm:text-5xl">
            {t("shop.collections")}
          </h1>
          <p className="mt-4 text-stone-500 font-medium">
            Browse our curated sets and find exactly what you're looking for.
          </p>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-stone-950"></div>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <div
                key={collection.name}
                onClick={() => navigate(`/shop?category=${collection.name}`)}
                className="group relative cursor-pointer overflow-hidden rounded-[40px] bg-white shadow-sm transition-all hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                  <p className="text-xs font-black uppercase tracking-widest text-white/70">
                    {collection.count} {t('shop.items')}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{collection.name}</h3>

                  <div className="mt-6 flex items-center gap-2 text-sm font-black transition-transform group-hover:translate-x-2">
                    Browse Collection
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Main>
      <Footer />
    </div>
  );
}
