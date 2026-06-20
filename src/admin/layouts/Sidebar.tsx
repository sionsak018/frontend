import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Package,
  ShoppingCart,
  Users,
  Shield,
  KeyRound,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();

  const menus = [
    {
      name: t('admin.dashboard'),
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: t('admin.categories'),
      path: "/admin/categories",
      icon: <FolderKanban size={18} />,
    },
    {
      name: t('admin.products'),
      path: "/admin/products",
      icon: <Package size={18} />,
    },
    {
      name: t('admin.orders'),
      path: "/admin/orders",
      icon: <ShoppingCart size={18} />,
    },
    // USERS MANAGEMENT
    {
      name: t('admin.users'),
      path: "/admin/users",
      icon: <Users size={18} />,
    },
    // ROLE MANAGEMENT
    {
      name: t('admin.roles'),
      path: "/admin/roles",
      icon: <Shield size={18} />,
    },
    // PERMISSION MANAGEMENT
    {
      name: t('admin.permissions'),
      path: "/admin/permissions",
      icon: <KeyRound size={18} />,
    },
    // SLIDER MANAGEMENT
    {
      name: t('admin.slides'),
      path: "/admin/slides",
      icon: <Sparkles size={18} />,
    },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0">
      {/* BRAND */}
      <div className="p-6 border-b border-gray-50 flex items-center gap-2">
        <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-200">
          <Sparkles size={18} />
        </div>
        <span className="font-bold text-lg tracking-tight text-gray-800">
          {t('admin.control_center')}
        </span>
      </div>

      {/* MENU */}
      <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">

        {menus.map((item) => {

          const isActive =
            location.pathname.startsWith(
              item.path
            );

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition relative ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >

              {/* ACTIVE BAR */}
              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-600 rounded-r-md" />
              )}

              <span
                className={`${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              >

                {item.icon}

              </span>

              {item.name}

            </Link>
          );
        })}

      </nav>

    </aside>
  );
}