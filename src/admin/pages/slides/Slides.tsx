import { useState } from "react";
import { Plus, Edit2, Trash2, Image as ImageIcon, ExternalLink } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";
import useSlides from "./useSlides";
import type { Slide } from "./useSlides";
import SlideModal from "./SlideModal";

export default function Slides() {
  const { slides, loading, createSlide, updateSlide, deleteSlide } = useSlides();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState<Slide | null>(null);

  const handleEdit = (slide: Slide) => {
    setSelectedSlide(slide);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedSlide(null);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (data: Partial<Slide>) => {
    if (selectedSlide) {
      return await updateSlide(selectedSlide.id, data);
    } else {
      return await createSlide(data);
    }
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Slider Management</h1>
            <p className="text-gray-500 text-sm mt-1">Manage homepage auto-playing slides</p>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition active:scale-95"
          >
            <Plus size={18} />
            Add New Slide
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gray-100 rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  {!slide.is_active && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="bg-white/90 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">Inactive</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <button
                      onClick={() => handleEdit(slide)}
                      className="p-2 bg-white rounded-xl shadow-lg hover:text-indigo-600 transition"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => deleteSlide(slide.id)}
                      className="p-2 bg-white rounded-xl shadow-lg hover:text-rose-600 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">
                      Order: {slide.order}
                    </span>
                    {slide.link && (
                      <a href={slide.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-800 transition">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-800 line-clamp-1">{slide.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-1">{slide.subtitle || "No subtitle"}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {slides.length === 0 && !loading && (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
            <ImageIcon size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-500 font-medium">No slides found. Create your first slide!</p>
          </div>
        )}
      </div>

      <SlideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        slide={selectedSlide}
      />
    </AdminLayout>
  );
}
