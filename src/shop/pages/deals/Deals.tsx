import { useMemo } from "react";
import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";
import useProducts from "../../../admin/pages/products/useProducts";
import ProductCard from "../../components/ProductCard";
import { useTranslation } from "react-i18next";
import { Tag } from "lucide-react";

export default function Deals() {
  const { products, loading } = useProducts();
  const { t } = useTranslation();

  const dealProducts = useMemo(() => {
    // Assuming 'Sale' or 'Hot' or any badge indicates a deal
    const dealBadges = ["sale", "hot", "best", "25% off", "50% off"];
    return products.filter((p) =>
      p.badge && dealBadges.includes(p.badge.toLowerCase())
    );
  }, [products]);

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />
      <Main>
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-xs font-black uppercase tracking-widest text-white mb-4">
            <Tag size={14} />
            {t("shop.deals")}
          </div>
          <h1 className="text-4xl font-black sm:text-5xl">
            {t("shop.deals")}
          </h1>
          <p className="mt-4 text-stone-500 font-medium">
            Don't miss out on these limited-time offers and amazing discounts.
          </p>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-stone-950"></div>
          </div>
        ) : dealProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {dealProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[40px] border border-dashed border-stone-300 bg-white p-20 text-center">
            <p className="text-xl font-black text-stone-400">
              No active deals right now. Check back soon!
            </p>
          </div>
        )}
      </Main>
      <Footer />
    </div>
  );
}
