import { useCallback, useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price: string;
  product?: {
    name: string;
    image: string;
  };
}

export interface Order {
  id: number;
  email: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  total_amount: string;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  created_at: string;
  items: OrderItem[];
}

export default function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/orders");
      console.log("Orders received:", res.data); // ពិនិត្យមើលក្នុង Console
      setOrders(res.data);
    } catch (error: any) {
      console.error("Fetch Orders Error:", error);
      if (error.response?.status === 401) {
        toast.error("Your session has expired. Please login again.");
      } else {
        toast.error("Failed to load orders");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const updateOrderStatus = async (id: number, status: Order['status']) => {
    try {
      await api.put(`/admin/orders/${id}`, { status });
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
      toast.success("Order updated");
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const deleteOrder = async (id: number) => {
    if (!window.confirm("Delete this order?")) return;
    try {
      await api.delete(`/admin/orders/${id}`);
      setOrders(prev => prev.filter(o => o.id !== id));
      toast.success("Order deleted");
    } catch (error) {
      toast.error("Failed to delete order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { orders, loading, updateOrderStatus, deleteOrder, refresh: fetchOrders };
}
