import { Link } from "react-router-dom";
import { Heart, Plus, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "react-i18next";
import type { Product } from "../../admin/pages/products/useProducts";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();

  const isKm = i18n.language === "km";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[40px] border border-stone-200/50 bg-white transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)]">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/5] overflow-hidden bg-stone-50"
      >
        <img
          src={product.image}
          alt={isKm && product.name_km ? product.name_km : product.name}
          className="h-full w-full object-cover transition duration-1000 group-hover:scale-110"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-stone-950/0 transition-colors duration-500 group-hover:bg-stone-950/5" />

        {/* Badge */}
        {(product.badge || (isKm && product.badge_km)) && (
          <div className="absolute left-5 top-5">
            <span className="rounded-full bg-stone-950/90 px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-white backdrop-blur-xl border border-white/10 shadow-lg">
              {isKm && product.badge_km ? product.badge_km : product.badge}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-stone-950 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-rose-500 hover:text-white shadow-xl">
          <Heart size={20} />
        </button>

        {/* Quick Add (Bottom Hover) */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full transition-transform duration-500 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/95 py-3.5 text-xs font-black uppercase tracking-wider text-stone-950 shadow-2xl backdrop-blur-md transition hover:bg-stone-950 hover:text-white"
          >
            <Plus size={16} />
            {t('shop.add_to_cart')}
          </button>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">
            {product.category}
          </span>
          <div className="flex items-center gap-1.5 rounded-full bg-amber-50/80 px-2.5 py-1 text-amber-700 border border-amber-100/50">
            <Star size={12} fill="currentColor" />
            <span className="text-[11px] font-black">{product.rating || 5.0}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-4 line-clamp-2 min-h-[3.5rem] text-[19px] font-black leading-[1.3] text-stone-950 transition hover:text-stone-600">
            {isKm && product.name_km ? product.name_km : product.name}
          </h3>
        </Link>

        <div className="mt-auto pt-6 flex items-center justify-between">
          <p className="text-2xl font-black tracking-tight text-stone-950">
            ${Number(product.price).toFixed(2)}
          </p>

          <div className="h-1 w-8 rounded-full bg-stone-100 transition-all duration-500 group-hover:w-12 group-hover:bg-stone-950" />
        </div>
      </div>
    </article>
  );
}
