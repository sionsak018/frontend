import { useEffect, useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    data: any
  ) => Promise<void>;
  editingUser?: any;
};

export default function UserModal({
  isOpen,
  onClose,
  onSubmit,
  editingUser,
}: Props) {

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    if (editingUser) {

      setForm({
        name: editingUser.name,
        email: editingUser.email,
        password: "",
      });

    } else {

      setForm({
        name: "",
        email: "",
        password: "",
      });
    }

  }, [editingUser]);

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setLoading(true);

    try {

      await onSubmit(form);

      onClose();

    } finally {

      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-lg rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">

          {editingUser
            ? "Edit User"
            : "Create User"}

        </h2>

        <form
          onSubmit={submit}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
            required
          />

          <input
            type="password"
            placeholder={
              editingUser
                ? "New Password (Optional)"
                : "Password"
            }
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password:
                  e.target.value,
              })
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
                : editingUser
                  ? "Update"
                  : "Create"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}