import { useEffect, useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => Promise<void>;
  editingPermission?: any;
};

export default function PermissionModal({
  isOpen,
  onClose,
  onSubmit,
  editingPermission,
}: Props) {

  const [name, setName] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // Auto Fill When Edit
  useEffect(() => {

    if (editingPermission) {

      setName(
        editingPermission.name
      );

    } else {

      setName("");
    }

  }, [editingPermission]);

  // Submit
  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!name) return;

    setLoading(true);

    try {

      await onSubmit(name);

      setName("");

      onClose();

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

        {/* Header */}
        <div className="border-b px-6 py-4 flex items-center justify-between">

          <div>

            <h2 className="text-xl font-bold text-gray-800">

              {editingPermission
                ? "Edit Permission"
                : "Create Permission"}

            </h2>

            <p className="text-sm text-gray-500 mt-1">

              Manage system permissions

            </p>

          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={submit}
          className="p-6 space-y-5"
        >

          {/* Permission Name */}
          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">

              Permission Name

            </label>

            <input
              type="text"
              placeholder="example: product.create"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className={`px-5 py-2.5 rounded-xl text-white font-semibold transition ${
                loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >

              {loading
                ? "Saving..."
                : editingPermission
                  ? "Update Permission"
                  : "Create Permission"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}