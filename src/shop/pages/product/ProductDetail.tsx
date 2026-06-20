import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";
import api from "../../../api/axios";
import type { Product } from "../../../admin/pages/products/useProducts";
import { useCart } from "../../../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const isKm = i18n.language === "km";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/shop/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f7f2] flex items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-stone-950"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f6f7f2] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-black">រកមិនឃើញផលិតផលទេ</h2>
        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 rounded-2xl bg-stone-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-stone-800"
        >
          <ArrowLeft size={18} />
          ត្រឡប់ទៅហាងវិញ
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />

      <Main>
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-stone-500 transition hover:text-stone-950"
        >
          <ArrowLeft size={18} />
          Back to results
        </button>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="relative aspect-square overflow-hidden rounded-[40px] border border-stone-200 bg-white shadow-sm">
            <img
              src={product.image}
              alt={isKm && product.name_km ? product.name_km : product.name}
              className="h-full w-full object-cover"
            />
            {(product.badge || (isKm && product.badge_km)) && (
              <div className="absolute left-6 top-6">
                <span className="rounded-full bg-stone-950/80 px-4 py-2 text-xs font-black uppercase tracking-wider text-white backdrop-blur-md">
                  {isKm && product.badge_km ? product.badge_km : product.badge}
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black uppercase tracking-widest text-stone-400">
                {isKm && product.category_km ? product.category_km : product.category}
              </span>
              <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">
                <Star size={16} fill="currentColor" />
                <span className="text-sm font-black">{product.rating || 5.0}</span>
                <span className="text-xs font-bold text-amber-700/60">(128 reviews)</span>
              </div>
            </div>

            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              {isKm && product.name_km ? product.name_km : product.name}
            </h1>

            <p className="mt-6 text-3xl font-black text-stone-950">
              ${Number(product.price).toFixed(2)}
            </p>

            <p className="mt-8 text-lg font-medium leading-relaxed text-stone-600">
              {isKm && product.description_km ? product.description_km : (product.description || `Experience the new ${product.name} designed for excellence.`)}
            </p>

            {/* Quantity and Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="grid h-12 w-12 place-items-center rounded-xl bg-stone-100 text-stone-600 transition hover:bg-stone-200 active:scale-90"
                >
                  <Minus size={20} />
                </button>
                <span className="flex h-12 w-12 items-center justify-center text-lg font-black">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="grid h-12 w-12 place-items-center rounded-xl bg-stone-950 text-white transition hover:bg-stone-800 active:scale-90"
                >
                  <Plus size={20} />
                </button>
              </div>

              <button
                onClick={() => product && addToCart(product, quantity)}
                className="flex h-15 flex-1 items-center justify-center gap-3 rounded-[24px] bg-stone-950 px-8 text-base font-black text-white shadow-xl shadow-stone-950/20 transition hover:bg-stone-800 active:scale-95"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>

              <button className="grid h-15 w-15 place-items-center rounded-[24px] border border-stone-200 bg-white text-stone-950 transition hover:border-stone-950 active:scale-95">
                <Heart size={24} />
              </button>
            </div>

            {/* Features */}
            <div className="mt-12 grid gap-4 border-t border-stone-200 pt-10 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-stone-100 text-stone-600">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-stone-400">Shipping</p>
                  <p className="text-sm font-bold">Free delivery</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-stone-100 text-stone-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-stone-400">Warranty</p>
                  <p className="text-sm font-bold">2 Years Local</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-stone-100 text-stone-600">
                  <RotateCcw size={20} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-stone-400">Return</p>
                  <p className="text-sm font-bold">30 Days free</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Main>

      <Footer />
    </div>
  );
}
