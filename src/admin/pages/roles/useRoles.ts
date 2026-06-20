import { useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

export default function useRoles() {

  const [roles, setRoles] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const fetchRoles = async () => {

    setLoading(true);

    try {

      const res = await api.get(
        "/admin/roles"
      );

      setRoles(res.data);

    } catch {

      toast.error(
        "Failed to fetch roles"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchRoles();

  }, []);

  const createRole = async (
    name: string
  ) => {

    await api.post(
      "/admin/roles",
      { name }
    );

    toast.success(
      "Role created"
    );

    await fetchRoles();
  };

  const updateRole = async (
    id: number,
    name: string
  ) => {

    await api.put(
      `/admin/roles/${id}`,
      { name }
    );

    toast.success(
      "Role updated"
    );

    await fetchRoles();
  };

  const deleteRole = async (
    id: number
  ) => {

    await api.delete(
      `/admin/roles/${id}`
    );

    toast.success(
      "Role deleted"
    );

    await fetchRoles();
  };

  return {
    roles,
    loading,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole,
  };
}
