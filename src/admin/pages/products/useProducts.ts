import { useCallback, useEffect, useState } from "react";
import api from "../../../api/axios";

export interface Product {
  id: number;
  name: string;
  name_km?: string;
  price: number;
  category: string;
  category_km?: string;
  stock: number;
  image: string;
  rating?: number;
  badge?: string;
  badge_km?: string;
  description?: string;
  description_km?: string;
}

export default function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/shop/products");
      setProducts(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (data: Omit<Product, "id">) => {
    try {
      await api.post("/admin/products", data);
      await fetchProducts();
    } catch (err: any) {
      throw new Error(err?.response?.data?.message || "Failed to create product");
    }
  };

  const updateProduct = async (id: number, data: Omit<Product, "id">) => {
    try {
      await api.put(`/admin/products/${id}`, data);
      await fetchProducts();
    } catch (err: any) {
      throw new Error(err?.response?.data?.message || "Failed to update product");
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      await api.delete(`/admin/products/${id}`);
      await fetchProducts();
    } catch (err: any) {
      throw new Error(err?.response?.data?.message || "Failed to delete product");
    }
  };

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    refetch: fetchProducts,
  };
}
