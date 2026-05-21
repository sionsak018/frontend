import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CategoryModal({
  isOpen,
  onClose,
  onSubmit,
  editingCategory,
}: any) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
    } else {
      setName("");
    }
  }, [editingCategory]);

  if (!isOpen) return null;

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onSubmit(name);
  };

  return (
    // បានដក backdrop-blur-sm ចេញហើយ ដើម្បីកុំអោយព្រិល background ខាងក្រោយ
    <div className="fixed inset-0 bg-gray-950/50 flex items-center justify-center z-50 p-4 transition-opacity">
      
      {/* Modal Core Window */}
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl border border-gray-100 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Absolute Close Option */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <X size={18} />
        </button>

        <h2 className="text-xl font-bold text-gray-900 mb-5 tracking-tight">
          {editingCategory ? "Edit Category" : "Create New Category"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Category Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 rounded-xl p-3 text-sm text-gray-800 transition outline-none placeholder-gray-400 bg-gray-50/50"
              placeholder="e.g., Summer Collection"
            />
          </div>

          {/* Dialog Action Footers */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-semibold text-sm rounded-xl transition border border-gray-100"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-sm transition"
            >
              {editingCategory ? "Save Changes" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}