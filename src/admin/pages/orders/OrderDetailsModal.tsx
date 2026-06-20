import { X, Package, User, MapPin, Calendar, CreditCard } from "lucide-react";
import type { Order } from "./useOrders";

interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export default function OrderDetailsModal({ isOpen, onClose, order }: OrderDetailsModalProps) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              Order Details <span className="text-indigo-600">#{order.id}</span>
            </h2>
            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">
              Placed on {new Date(order.created_at).toLocaleString()}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition text-gray-400 hover:text-gray-900 border border-transparent hover:border-gray-100">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Customer Info */}
            <div className="space-y-6">
              <section>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                  <User size={14} /> Customer Information
                </h3>
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <p className="font-bold text-gray-900">{order.name}</p>
                  <p className="text-sm text-gray-500 font-medium">{order.email}</p>
                </div>
              </section>

              <section>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                  <MapPin size={14} /> Shipping Address
                </h3>
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <p className="text-sm text-gray-700 font-medium leading-relaxed">
                    {order.address}<br />
                    {order.city}, {order.zip}
                  </p>
                </div>
              </section>
            </div>

            {/* Order Items */}
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                <Package size={14} /> Order Items
              </h3>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="h-12 w-12 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
                      {item.product?.image ? (
                        <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-gray-300">
                          <Package size={20} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{item.product?.name || "Product Deleted"}</p>
                      <p className="text-[10px] text-gray-400 font-bold">Qty: {item.quantity} × ${Number(item.price).toFixed(2)}</p>
                    </div>
                    <p className="text-sm font-black text-gray-900">${(Number(item.price) * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Total Card */}
              <div className="mt-6 p-4 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase opacity-80">Total Amount</span>
                  <span className="text-2xl font-black">${Number(order.total_amount).toFixed(2)}</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <CreditCard size={14} />
            Status: <span className="text-indigo-600 font-black">{order.status}</span>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-black transition hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
