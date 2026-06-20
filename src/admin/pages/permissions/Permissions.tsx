import { useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import PermissionTable from "./PermissionTable";
import PermissionModal from "./PermissionModal";
import usePermissions from "./usePermissions";
import { Plus } from "lucide-react";

export default function Permissions() {

  const {
    permissions,
    createPermission,
    updatePermission,
    deletePermission,
  } = usePermissions();

  const [open, setOpen] =
    useState(false);

  const [editing, setEditing] =
    useState<any>(null);

  // Open Create Modal
  const openCreate = () => {

    setEditing(null);

    setOpen(true);
  };

  // Open Edit Modal
  const openEdit = (
    permission: any
  ) => {

    setEditing(permission);

    setOpen(true);
  };

  // Submit Create / Update
  const submit = async (
    name: string
  ) => {

    try {

      if (editing) {

        await updatePermission(
          editing.id,
          name
        );

      } else {

        await createPermission(
          name
        );

      }

      setOpen(false);

    } catch (error) {

      console.log(error);
    }
  };

  // Delete
  const remove = async (
    id: number
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this permission?"
      );

    if (!confirmDelete) return;

    try {

      await deletePermission(id);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <AdminLayout>

      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">

              Permissions

            </h1>

            <p className="text-sm font-medium text-gray-400 mt-1">

              Manage system access permissions

            </p>

          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition duration-200"
          >

            <Plus size={16} />

            Add Permission

          </button>

        </div>

        {/* Table */}
        <div className="mt-4">

          <PermissionTable
            permissions={permissions}
            onEdit={openEdit}
            onDelete={remove}
          />

        </div>

      </div>

      {/* Modal */}
      <PermissionModal
        isOpen={open}
        onClose={() =>
          setOpen(false)
        }
        onSubmit={submit}
        editingPermission={editing}
      />

    </AdminLayout>
  );
}
