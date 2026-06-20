import { useEffect, useState } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  user: any;
};

export default function UserRoleModal({
  isOpen,
  onClose,
  onSaved,
  user,
}: Props) {

  const [roles, setRoles] =
    useState<any[]>([]);

  const [selected, setSelected] =
    useState<string[]>([]);

  useEffect(() => {

    if (user) {

      setSelected(
        user.roles.map(
          (r: any) => r.name
        )
      );
    }

    fetchRoles();

  }, [user]);

  const fetchRoles = async () => {

    const res = await api.get(
      "/admin/roles"
    );

    setRoles(res.data);
  };

  const toggleRole = (
    name: string
  ) => {

    if (selected.includes(name)) {

      setSelected(
        selected.filter(
          (r) => r !== name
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
        `/admin/users/${user.id}/roles`,
        {
          roles: selected,
        }
      );

      toast.success(
        "Roles updated"
      );

      await onSaved();
      onClose();

    } catch {

      toast.error(
        "Update failed"
      );
    }
  };

  if (!isOpen || !user)
    return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-2xl rounded-2xl p-6">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">

            {user.name} Roles

          </h2>

          <button
            onClick={onClose}
            className="text-xl"
          >
            ×
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4">

          {roles.map((role) => (

            <label
              key={role.id}
              className="flex items-center gap-3 border rounded-xl px-4 py-3 hover:bg-gray-50 cursor-pointer"
            >

              <input
                type="checkbox"
                checked={selected.includes(
                  role.name
                )}
                onChange={() =>
                  toggleRole(role.name)
                }
              />

              <span>
                {role.name}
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
