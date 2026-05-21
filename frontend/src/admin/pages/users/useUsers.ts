import { useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

export default function useUsers() {

  const [users, setUsers] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const fetchUsers = async () => {

    setLoading(true);

    try {

      const res = await api.get(
        "/admin/users"
      );

      setUsers(res.data);

    } catch {

      toast.error(
        "Failed to fetch users"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchUsers();

  }, []);

  const createUser = async (
    data: any
  ) => {

    await api.post(
      "/admin/users",
      data
    );

    toast.success(
      "User created"
    );

    await fetchUsers();
  };

  const updateUser = async (
    id: number,
    data: any
  ) => {

    await api.put(
      `/admin/users/${id}`,
      data
    );

    toast.success(
      "User updated"
    );

    await fetchUsers();
  };

  const deleteUser = async (
    id: number
  ) => {

    await api.delete(
      `/admin/users/${id}`
    );

    toast.success(
      "User deleted"
    );

    await fetchUsers();
  };

  return {
    users,
    loading,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
