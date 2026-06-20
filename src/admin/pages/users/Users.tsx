import { useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import UserTable from "./UserTable";
import UserModal from "./UserModal";
import UserRoleModal from "./UserRoleModal";
import UserPermissionModal from "./UserPermissionModal";
import useUsers from "./useUsers";
import { Plus } from "lucide-react";

export default function Users() {

  const {
    users,
    createUser,
    updateUser,
    deleteUser,
    fetchUsers,
  } = useUsers();

  const [open, setOpen] =
    useState(false);

  const [editing, setEditing] =
    useState<any>(null);

  const [roleOpen, setRoleOpen] =
    useState(false);

  const [permissionOpen, setPermissionOpen] =
    useState(false);

  const [selectedUser, setSelectedUser] =
    useState<any>(null);

  const openCreate = () => {

    setEditing(null);

    setOpen(true);
  };

  const openEdit = (
    user: any
  ) => {

    setEditing(user);

    setOpen(true);
  };

  const openRole = (
    user: any
  ) => {

    setSelectedUser(user);

    setRoleOpen(true);
  };

  const openPermission = (
    user: any
  ) => {

    setSelectedUser(user);

    setPermissionOpen(true);
  };

  const submit = async (
    data: any
  ) => {

    if (editing) {

      await updateUser(
        editing.id,
        data
      );

    } else {

      await createUser(data);
    }

    setOpen(false);
  };

  const remove = async (
    id: number
  ) => {

    if (
      !window.confirm(
        "Delete this user?"
      )
    ) return;

    await deleteUser(id);
  };

  return (
    <AdminLayout>

      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-extrabold">

              Users

            </h1>

            <p className="text-gray-400 mt-1">

              Manage system users

            </p>

          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl"
          >

            <Plus size={16} />

            Add User

          </button>

        </div>

        {/* Table */}
        <UserTable
          users={users}
          onEdit={openEdit}
          onDelete={remove}
          onRole={openRole}
          onPermission={openPermission}
        />

      </div>

      {/* User Modal */}
      <UserModal
        isOpen={open}
        onClose={() =>
          setOpen(false)
        }
        onSubmit={submit}
        editingUser={editing}
      />

      {/* User Role Modal */}
      <UserRoleModal
        isOpen={roleOpen}
        onClose={() =>
          setRoleOpen(false)
        }
        onSaved={fetchUsers}
        user={selectedUser}
      />

      {/* User Permission Modal */}
      <UserPermissionModal
        isOpen={permissionOpen}
        onClose={() =>
          setPermissionOpen(false)
        }
        onSaved={fetchUsers}
        user={selectedUser}
      />

    </AdminLayout>
  );
}
