import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type { Slide } from "./useSlides";

interface SlideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Slide>) => Promise<boolean>;
  slide: Slide | null;
}

export default function SlideModal({ isOpen, onClose, onSubmit, slide }: SlideModalProps) {
  const [formData, setFormData] = useState<Partial<Slide>>({
    title: "",
    title_km: "",
    subtitle: "",
    subtitle_km: "",
    image: "",
    link: "",
    order: 0,
    is_active: true,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (slide) {
      setFormData(slide);
    } else {
      setFormData({
        title: "",
        title_km: "",
        subtitle: "",
        subtitle_km: "",
        image: "",
        link: "",
        order: 0,
        is_active: true,
      });
    }
  }, [slide, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await onSubmit(formData);
    setLoading(false);
    if (success) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <h3 className="font-bold text-gray-800">
            {slide ? "Edit Slide" : "Create New Slide"}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Title (EN)</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Title (KM)</label>
              <input
                type="text"
                value={formData.title_km}
                onChange={(e) => setFormData({ ...formData, title_km: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Subtitle (EN)</label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Subtitle (KM)</label>
              <input
                type="text"
                value={formData.subtitle_km}
                onChange={(e) => setFormData({ ...formData, subtitle_km: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Image URL</label>
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Link</label>
              <input
                type="text"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Order</label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-sm transition"
              />
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">Active</label>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : slide ? "Update Slide" : "Create Slide"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
