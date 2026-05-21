import { useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

type Permission = {
  id: number;
  name: string;
};

export default function usePermissions() {

  const [permissions, setPermissions] =
    useState<Permission[]>([]);

  const [loading, setLoading] =
    useState(false);

  // Fetch Permissions
  const fetchPermissions = async () => {

    setLoading(true);

    try {

      const res = await api.get(
        "/admin/permissions"
      );

      setPermissions(res.data);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch permissions"
      );

    } finally {

      setLoading(false);
    }
  };

  // Initial Load
  useEffect(() => {

    fetchPermissions();

  }, []);

  // Create Permission
  const createPermission = async (
    name: string
  ) => {

    try {

      await api.post(
        "/admin/permissions",
        { name }
      );

      toast.success(
        "Permission created"
      );

      await fetchPermissions();

    } catch (error: any) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Create failed"
      );

      throw error;
    }
  };

  // Update Permission
  const updatePermission = async (
    id: number,
    name: string
  ) => {

    try {

      await api.put(
        `/admin/permissions/${id}`,
        { name }
      );

      toast.success(
        "Permission updated"
      );

      await fetchPermissions();

    } catch (error: any) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Update failed"
      );

      throw error;
    }
  };

  // Delete Permission
  const deletePermission = async (
    id: number
  ) => {

    try {

      await api.delete(
        `/admin/permissions/${id}`
      );

      toast.success(
        "Permission deleted"
      );

      await fetchPermissions();

    } catch (error: any) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );

      throw error;
    }
  };

  return {
    permissions,
    loading,
    fetchPermissions,
    createPermission,
    updatePermission,
    deletePermission,
  };
}
