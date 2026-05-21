import { useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../../layouts/Navbar"; // ✅ Added Navbar Import

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", form);
      
      toast.success("បង្កើតគណនីបានជោគជ័យ! សូមចូលប្រើប្រាស់គណនីរបស់អ្នក។");
      navigate("/login");
    } catch (error: any) {
      console.log(error);
      const serverMessage = error.response?.data?.message || "មានបញ្ហាក្នុងការចុះឈ្មោះ! សូមព្យាយាមម្តងទៀត។";
      
      toast.error(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f2] text-stone-950">
      {/* ✅ Navbar placed at the top */}
      <Navbar cartCount={0} />

      {/* ✅ Centered Form Content Body */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-stone-200/60">
          <div className="text-center">
            <h2 className="text-3xl font-black text-stone-950 tracking-tight">
              បង្កើតគណនីថ្មី
            </h2>
            <p className="mt-2 text-sm text-stone-500 font-medium">
              សូមបំពេញព័ត៌មានខាងក្រោមដើម្បីចុះឈ្មោះចូលប្រើប្រាស់
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={submit}>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-stone-400 uppercase tracking-wider mb-1">
                  ឈ្មោះពេញ
                </label>
                <input
                  type="text"
                  required
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-stone-200 placeholder-stone-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:border-stone-950 text-sm transition-all bg-stone-50/50"
                  placeholder="ឧ. សុខ ពិសិដ្ឋ"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-black text-stone-400 uppercase tracking-wider mb-1">
                  អាសយដ្ឋានអ៊ីមែល
                </label>
                <input
                  type="email"
                  required
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-stone-200 placeholder-stone-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:border-stone-950 text-sm transition-all bg-stone-50/50"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-black text-stone-400 uppercase tracking-wider mb-1">
                  លេខកូដសម្ងាត់
                </label>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-stone-200 placeholder-stone-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:border-stone-950 text-sm transition-all bg-stone-50/50"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center py-3 px-4 text-sm font-black rounded-xl text-white bg-stone-950 hover:bg-stone-900 transition-all shadow-md ${
                loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg"
              }`}
            >
              {loading ? "កំពុងបង្កើតគណនី..." : "ចុះឈ្មោះប្រើប្រាស់"}
            </button>
          </div>

            <div className="text-center text-sm font-medium text-stone-500">
              <span>មានគណនីរួចហើយមែនទេ? </span>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-black text-stone-950 hover:underline transition focus:outline-none"
              >
                ចូលប្រើប្រាស់នៅទីនេះ
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}