import AdminLayout from "../../layouts/AdminLayout";
import { Link } from "react-router-dom";
import { Users, Package, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight, Store } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { t } = useTranslation();

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto p-2 space-y-8">
        
        {/* Modern Dynamic Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              {t('admin.overview')}
            </h1>
            <p className="text-sm font-medium text-gray-400 mt-1">
              Live updates regarding your ecosystem performance.
            </p>
          </div>
          
          <div className="self-start sm:self-auto flex items-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 py-2 shadow-sm text-sm font-semibold transition"
            >
              <Store size={16} />
              {t('shop.back_to_shop')}
            </Link>

            <div className="inline-flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm text-xs font-semibold text-gray-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {t('admin.live_metrics')}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Total Users Card */}
          <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('admin.total_users')}</span>
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                <Users size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold text-gray-900 tracking-tight">120</span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full px-2 py-0.5">
                <ArrowUpRight size={12} /> +12%
              </span>
            </div>
          </div>

          {/* Total Products Card */}
          <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('admin.total_products')}</span>
              <div className="p-3 rounded-xl bg-purple-50 text-purple-600 transition-colors group-hover:bg-purple-100">
                <Package size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold text-gray-900 tracking-tight">45</span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full px-2 py-0.5">
                <ArrowUpRight size={12} /> +4%
              </span>
            </div>
          </div>

          {/* Total Orders Card */}
          <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('admin.total_orders')}</span>
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-100">
                <ShoppingCart size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold text-gray-900 tracking-tight">89</span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium bg-rose-50 text-rose-700 rounded-full px-2 py-0.5">
                <ArrowDownRight size={12} /> -2%
              </span>
            </div>
          </div>

          {/* Revenue Card */}
          <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{t('admin.revenue')}</span>
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
                <DollarSign size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent tracking-tight">
                $12,500
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full px-2 py-0.5">
                <ArrowUpRight size={12} /> +18%
              </span>
            </div>
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}
