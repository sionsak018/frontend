import { useCallback, useEffect, useState } from "react";
import api from "../../../api/axios";

type Category = {
  id: number;
  name: string;
  name_km: string;
  slug: string;
};

export default function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [fetchLoading, setFetchLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // =====================
  // FETCH
  // =====================
  const fetchCategories = useCallback(async () => {
    setFetchLoading(true);
    setError(null);

    try {
      const res = await api.get("/admin/categories");
      setCategories(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load categories");
    } finally {
      setFetchLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // =====================
  // CREATE
  // =====================
  const createCategory = async (name: string, name_km: string) => {
    setActionLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.post("/admin/categories", { name, name_km });

      setSuccess("Category created successfully");

      await fetchCategories();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create category");
    } finally {
      setActionLoading(false);
    }
  };

  // =====================
  // UPDATE
  // =====================
  const updateCategory = async (id: number, name: string, name_km: string) => {
    setActionLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.put(`/admin/categories/${id}`, { name, name_km });

      setSuccess("Category updated successfully");

      await fetchCategories();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to update category");
    } finally {
      setActionLoading(false);
    }
  };

  // =====================
  // DELETE
  // =====================
  const deleteCategory = async (id: number) => {
    setActionLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.delete(`/admin/categories/${id}`);

      setSuccess("Category deleted successfully");

      await fetchCategories();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete category");
    } finally {
      setActionLoading(false);
    }
  };

  // =====================
  // RETURN
  // =====================
  return {
    categories,

    fetchLoading,
    actionLoading,

    error,
    success,

    createCategory,
    updateCategory,
    deleteCategory,

    refetch: fetchCategories,
  };
}
