import { useEffect, useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => Promise<void>;
  editingRole?: any;
};

export default function RoleModal({
  isOpen,
  onClose,
  onSubmit,
  editingRole,
}: Props) {

  const [name, setName] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    if (editingRole) {

      setName(editingRole.name);

    } else {

      setName("");
    }

  }, [editingRole]);

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setLoading(true);

    try {

      await onSubmit(name);

      onClose();

    } finally {

      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-md rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">

          {editingRole
            ? "Edit Role"
            : "Create Role"}

        </h2>

        <form
          onSubmit={submit}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Role Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-indigo-600 text-white"
            >

              {loading
                ? "Saving..."
                : editingRole
                  ? "Update"
                  : "Create"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}