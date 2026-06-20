import AdminLayout from "../../layouts/AdminLayout";
import useOrders from "./useOrders";
import type { Order } from "./useOrders";
import { Search, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import OrderDetailsModal from "./OrderDetailsModal";

export default function Orders() {
  const { orders, loading, updateOrderStatus, deleteOrder } = useOrders();
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const filteredOrders = orders.filter(o =>
    o.name.toLowerCase().includes(search.toLowerCase()) ||
    o.email.toLowerCase().includes(search.toLowerCase()) ||
    o.id.toString().includes(search)
  );

  const getStatusStyle = (status: Order['status']) => {
    switch (status) {
      case 'paid': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'shipped': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'completed': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'cancelled': return 'bg-rose-50 text-rose-700 border-rose-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-400 mt-1">Manage customer orders and payment status</p>
        </div>

        {/* SEARCH */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by Order ID, Name or Email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400">Loading orders...</div>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px]">Order</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px]">Customer</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px]">Total</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px]">Status</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px]">Date</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-gray-500 text-[10px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition group">
                    <td className="px-6 py-4 font-black text-gray-900">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{order.name}</div>
                      <div className="text-xs text-gray-400 font-medium">{order.email}</div>
                    </td>
                    <td className="px-6 py-4 font-black text-gray-950">${Number(order.total_amount).toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-black outline-none transition cursor-pointer ${getStatusStyle(order.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-gray-400 font-medium whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(order)}
                          className="p-2 text-gray-400 hover:text-indigo-600 transition"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => deleteOrder(order.id)}
                          className="p-2 text-gray-400 hover:text-rose-500 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loading && filteredOrders.length === 0 && (
            <div className="p-12 text-center text-gray-400 font-medium">No orders found.</div>
          )}
        </div>
      </div>

      <OrderDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        order={selectedOrder}
      />
    </AdminLayout>
  );
}
