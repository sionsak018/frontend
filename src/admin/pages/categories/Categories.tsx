import { useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import useCategories from "./useCategories";
import CategoryTable from "./CategoryTable";
import CategoryModal from "./CategoryModal";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

type Category = {
  id: number;
  name: string;
  slug: string;
};

export default function Categories() {

  const {
    categories,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  // OPEN CREATE
  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  // OPEN EDIT
  const openEdit = (cat: Category) => {
    setEditing(cat);
    setOpen(true);
  };

  // SUBMIT (CREATE / UPDATE)
  const submit = async (name: string, name_km: string) => {

    try {

      if (editing) {
        await updateCategory(editing.id, name, name_km);
        toast.success("Category updated successfully");
      } else {
        await createCategory(name, name_km);
        toast.success("Category created successfully");
      }

      setOpen(false);

    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  // DELETE (SAFE WRAPPER)
  const handleDelete = async (id: number) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCategory(id);
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };

  return (
    <AdminLayout>

      <div className="max-w-7xl mx-auto space-y-6">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">
              Categories
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              Organize your store products into categories
            </p>
          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl"
          >
            <Plus size={16} />
            Add Category
          </button>

        </div>

        {/* TABLE */}
        <div className="mt-4">

          <CategoryTable
            categories={categories}
            onEdit={openEdit}
            onDelete={handleDelete}
          />

        </div>

      </div>

      {/* MODAL */}
      <CategoryModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={submit}
        editingCategory={editing}
      />

    </AdminLayout>
  );
}