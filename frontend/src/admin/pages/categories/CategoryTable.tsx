import { Pencil, Trash2 } from "lucide-react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

export default function CategoryTable({
  categories,
  onEdit,
  onDelete,
}: {
  categories: Category[];
  onEdit: (cat: Category) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          
          {/* Table Header Row */}
          <thead className="bg-gray-50/70 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">ID</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Category Name</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">URL Slug</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body Content Rows */}
          <tbody className="divide-y divide-gray-100">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-sm text-gray-400 font-medium">
                  No categories found. Click Add Category to get started.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors group">
                  
                  {/* ID Column */}
                  <td className="px-6 py-4 text-sm font-semibold text-gray-400">
                    #{cat.id}
                  </td>
                  
                  {/* Name Column */}
                  <td className="px-6 py-4 text-sm font-bold text-gray-800">
                    {cat.name}
                  </td>
                  
                  {/* Slug Column */}
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                    <span className="bg-gray-50 border border-gray-100 px-2 py-1 rounded-md text-xs font-mono">
                      {cat.slug}
                    </span>
                  </td>

                  {/* Operational Action Column */}
                  <td className="px-6 py-4 text-sm text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      
                      {/* Edit Option */}
                      <button
                        onClick={() => onEdit(cat)}
                        className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors duration-150"
                        title="Edit Category"
                      >
                        <Pencil size={16} />
                      </button>

                      {/* Delete Option */}
                      <button
                        onClick={() => onDelete(cat.id)}
                        className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors duration-150"
                        title="Delete Category"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}