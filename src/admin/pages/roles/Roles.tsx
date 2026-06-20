import { useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import RoleTable from "./RoleTable";
import RoleModal from "./RoleModal";
import RolePermissionModal from "./RolePermissionModal";
import useRoles from "./useRoles";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

export default function Roles() {

  const {
    roles,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole,
  } = useRoles();

  const [open, setOpen] =
    useState(false);

  const [editing, setEditing] =
    useState<any>(null);

  const [permissionOpen, setPermissionOpen] =
    useState(false);

  const [selectedRole, setSelectedRole] =
    useState<any>(null);

  const openCreate = () => {

    setEditing(null);

    setOpen(true);
  };

  const openEdit = (
    role: any
  ) => {

    setEditing(role);

    setOpen(true);
  };

  const openPermission = (
    role: any
  ) => {

    setSelectedRole(role);

    setPermissionOpen(true);
  };

  const submit = async (
    name: string
  ) => {

    try {

      if (editing) {

        await updateRole(
          editing.id,
          name
        );

      } else {

        await createRole(name);
      }

      setOpen(false);

    } catch {

      toast.error(
        "Something went wrong"
      );
    }
  };

  const remove = async (
    id: number
  ) => {

    if (
      !window.confirm(
        "Delete this role?"
      )
    ) return;

    await deleteRole(id);
  };

  return (
    <AdminLayout>

      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-extrabold">

              Roles

            </h1>

            <p className="text-gray-400 mt-1">

              Manage system roles

            </p>

          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl"
          >

            <Plus size={16} />

            Add Role

          </button>

        </div>

        {/* Table */}
        <RoleTable
          roles={roles}
          onEdit={openEdit}
          onDelete={remove}
          onPermission={openPermission}
        />

      </div>

      {/* Modal */}
      <RoleModal
        isOpen={open}
        onClose={() =>
          setOpen(false)
        }
        onSubmit={submit}
        editingRole={editing}
      />

      {/* Permission Modal */}
      <RolePermissionModal
        isOpen={permissionOpen}
        onClose={() =>
          setPermissionOpen(false)
        }
        onSaved={fetchRoles}
        role={selectedRole}
      />

    </AdminLayout>
  );
}
