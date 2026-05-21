import { useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  role: any;
};

export default function RolePermissionModal({
  isOpen,
  onClose,
  onSaved,
  role,
}: Props) {

  const [permissions, setPermissions] =
    useState<any[]>([]);

  const [selected, setSelected] =
    useState<string[]>([]);

  useEffect(() => {

    if (role) {

      setSelected(
        role.permissions.map(
          (p: any) => p.name
        )
      );
    }

    fetchPermissions();

  }, [role]);

  const fetchPermissions = async () => {

    const res = await api.get(
      "/admin/permissions"
    );

    setPermissions(res.data);
  };

  const togglePermission = (
    name: string
  ) => {

    if (selected.includes(name)) {

      setSelected(
        selected.filter(
          (p) => p !== name
        )
      );

    } else {

      setSelected([
        ...selected,
        name,
      ]);
    }
  };

  const save = async () => {

    try {

      await api.post(
        `/admin/roles/${role.id}/permissions`,
        {
          permissions: selected,
        }
      );

      toast.success(
        "Permissions updated"
      );

      await onSaved();
      onClose();

    } catch {

      toast.error(
        "Update failed"
      );
    }
  };

  if (!isOpen || !role) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-2xl rounded-2xl p-6">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">

            {role.name} Permissions

          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 text-xl"
          >
            ×
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto">

          {permissions.map((perm) => (

            <label
              key={perm.id}
              className="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer hover:bg-gray-50"
            >

              <input
                type="checkbox"
                checked={selected.includes(
                  perm.name
                )}
                onChange={() =>
                  togglePermission(
                    perm.name
                  )
                }
              />

              <span>
                {perm.name}
              </span>

            </label>

          ))}

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={save}
            className="px-5 py-2 rounded-xl bg-indigo-600 text-white"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
}
