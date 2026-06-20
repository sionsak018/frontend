import { useState, useEffect } from "react";
import { LogIn, LogOut, ShoppingBag, LayoutDashboard, Languages } from "lucide-react"; // ✅ Added LayoutDashboard icon
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  // ✅ Read directly from localStorage on every render pass
  const [hasToken, setHasToken] = useState(!!localStorage.getItem("token"));
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);

    try {
      const roles: string[] = JSON.parse(localStorage.getItem("roles") || "[]");
      setIsAdmin(roles.includes("ADMIN"));
    } catch (e) {
      setIsAdmin(false);
    }
  }, [location]); // Re-check when route changes

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith("en") ? "km" : "en";
    i18n.changeLanguage(newLang);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    localStorage.removeItem("user");
    setHasToken(false);
    setIsAdmin(false);
    navigate("/login", { replace: true });
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#f6f7f2]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1700px] items-center justify-between px-4 sm:px-10">

        {/* Brand Logo */}
        <div className="group flex items-center gap-3 cursor-pointer" onClick={() => navigate("/shop")}>
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 opacity-20 blur-sm transition-opacity group-hover:opacity-40" />
            <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-stone-950 text-white shadow-lg">
              <ShoppingBag size={20} />
            </div>
          </div>

          <div>
            <p className="text-lg font-black tracking-tight bg-gradient-to-r from-stone-950 to-stone-600 bg-clip-text text-transparent">
              ONLINE SHOP
            </p>
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-stone-400">
              {i18n.language.startsWith('km') ? 'ហាងកម្រិតខ្ពស់' : 'Premium Store'}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 text-xs font-black uppercase tracking-widest text-stone-500 md:flex">
          <button
            className={`relative transition-colors hover:text-stone-950 group/link ${isActive('/shop') ? 'text-stone-950' : ''}`}
            onClick={() => navigate("/shop")}
          >
            {t('shop.home')}
            <span className={`absolute -bottom-1 left-0 h-0.5 w-full bg-stone-950 transition-transform ${isActive('/shop') ? 'scale-x-100' : 'scale-x-0 group-hover/link:scale-x-100'}`} />
          </button>

          <button
            className={`relative transition-colors hover:text-stone-950 group/link ${isActive('/new-arrivals') ? 'text-stone-950' : ''}`}
            onClick={() => navigate("/new-arrivals")}
          >
            {t('shop.new_arrivals')}
            <span className={`absolute -bottom-1 left-0 h-0.5 w-full bg-stone-950 transition-transform ${isActive('/new-arrivals') ? 'scale-x-100' : 'scale-x-0 group-hover/link:scale-x-100'}`} />
          </button>

          <button
            className={`relative transition-colors hover:text-stone-950 group/link ${isActive('/collections') ? 'text-stone-950' : ''}`}
            onClick={() => navigate("/collections")}
          >
            {t('shop.collections')}
            <span className={`absolute -bottom-1 left-0 h-0.5 w-full bg-stone-950 transition-transform ${isActive('/collections') ? 'scale-x-100' : 'scale-x-0 group-hover/link:scale-x-100'}`} />
          </button>

          <button
            className={`relative transition-colors hover:text-stone-950 group/link ${isActive('/deals') ? 'text-rose-500' : ''}`}
            onClick={() => navigate("/deals")}
          >
            {t('shop.deals')}
            <span className={`absolute -bottom-1 left-0 h-0.5 w-full bg-rose-500 transition-transform ${isActive('/deals') ? 'scale-x-100' : 'scale-x-0 group-hover/link:scale-x-100'}`} />
          </button>
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-3">

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 text-[10px] font-black uppercase tracking-widest text-stone-700 shadow-sm transition-all hover:border-stone-400 active:scale-95"
          >
            <Languages size={15} className="text-stone-400" />
            <span>{i18n.language.substring(0, 2)}</span>
          </button>

          {/* ✅ Dashboard Button - Only appears if logged-in account has an ADMIN role */}
          {hasToken && isAdmin && (
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-amber-400 px-4 text-xs font-black uppercase tracking-wider text-amber-950 shadow-lg shadow-amber-200 transition-all hover:bg-amber-300 active:scale-95"
            >
              <LayoutDashboard size={16} />
              {t('admin.dashboard')}
            </button>
          )}

          {/* Cart Button */}
          <button
            onClick={() => navigate("/cart")}
            className="group relative grid h-11 w-11 place-items-center rounded-2xl border border-stone-200 bg-white text-stone-700 shadow-sm transition-all hover:border-stone-950 hover:text-stone-950 active:scale-95"
          >
            <ShoppingBag size={20} className="transition-transform group-hover:-rotate-12" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[9px] font-black text-white ring-4 ring-[#f6f7f2] shadow-lg shadow-rose-500/30">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Button */}
          {!hasToken ? (
            <button
              onClick={() => navigate("/login")}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-stone-950 px-5 text-xs font-black uppercase tracking-wider text-white shadow-xl shadow-stone-950/20 transition-all hover:bg-stone-800 active:scale-95"
            >
              <LogIn size={16} />
              {t('common.login')}
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-rose-500 px-5 text-xs font-black uppercase tracking-wider text-white shadow-xl shadow-rose-500/20 transition-all hover:bg-rose-600 active:scale-95"
            >
              <LogOut size={16} />
              {t('common.logout')}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
