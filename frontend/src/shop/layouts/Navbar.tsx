import { useState } from "react";
import { LogIn, LogOut, ShoppingBag, LayoutDashboard } from "lucide-react"; // ✅ Added LayoutDashboard icon
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  cartCount: number;
}

export default function Navbar({ cartCount }: NavbarProps) {
  const navigate = useNavigate();
  
  // ✅ This dummy state is used purely to force a clean re-render when logging out
  const [, setUpdateTick] = useState<number>(0);

  // ✅ Read directly from localStorage on every render pass
  const hasToken = !!localStorage.getItem("token");

  // ✅ Read and parse user roles to check for admin authorization
  const roles: string[] = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("ADMIN");

  const handleLogout = () => {
    // 1. Clear storage keys
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    localStorage.removeItem("user");
    
    // 2. Force React to re-render the component right now
    setUpdateTick(prev => prev + 1);

    // 3. Send user back to login screen
    navigate("/login", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#f6f7f2]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/shop")}>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-stone-950 text-white">
            <ShoppingBag size={20} />
          </div>

          <div>
            <p className="text-lg font-black tracking-wide">
              SABAY SHOP
            </p>
            <p className="text-xs font-semibold text-stone-500">
              Modern Khmer Store
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-7 text-sm font-bold text-stone-600 md:flex">
          <button className="text-stone-950" onClick={() => navigate("/shop")}>Shop</button>
          <button>New arrivals</button>
          <button>Collections</button>
          <button>Deals</button>
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-3">

          {/* ✅ Dashboard Button - Only appears if logged-in account has an ADMIN role */}
          {hasToken && isAdmin && (
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="inline-flex h-11 items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 text-sm font-bold text-amber-900 shadow-sm transition hover:bg-amber-100"
            >
              <LayoutDashboard size={17} />
              Dashboard
            </button>
          )}

          {/* Cart Button */}
          <button className="relative grid h-11 w-11 place-items-center rounded-2xl border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:border-stone-300">
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-xs font-black text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Button */}
          {!hasToken ? (
            <button
              onClick={() => navigate("/login")}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-stone-950 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-stone-800"
            >
              <LogIn size={17} />
              Login
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-red-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
            >
              <LogOut size={17} />
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}