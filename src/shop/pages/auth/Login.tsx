import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../../layouts/Navbar"; // ✅ Added Navbar Import

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const roles = JSON.parse(localStorage.getItem("roles") || "[]");

    if (token) {
      if (roles.includes("ADMIN")) {
        navigate("/admin/dashboard");
      } else {
        const from = (location.state as any)?.from || "/shop";
        navigate(from, { replace: true });
      }
    }
  }, [navigate, location.state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.token;
      const user = res.data.user;
      const roles = res.data.roles || [];

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("roles", JSON.stringify(roles));

      toast.success(`ស្វាគមន៍មកវិញ, ${user?.name || 'អ្នកប្រើប្រាស់'}!`);

      if (roles.includes("ADMIN")) {
        navigate("/admin/dashboard");
      } else {
        const from = (location.state as any)?.from || "/shop";
        navigate(from, { replace: true });
      }

    } catch (error: any) {
      console.log(error);
      
      if (error.response?.status === 401) {
        toast.error("Email or Password is incorrect!");
      } else if (error.response?.status === 422) {
        toast.error("សូមបំពេញព័ត៌មានឲ្យបានត្រឹមត្រូវ!");
      } else {
        toast.error("មានបញ្ហាក្នុងប្រព័ន្ធ សូមព្យាយាមម្ដងទៀត។");
      }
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
              ចូលប្រើប្រាស់ប្រព័ន្ធ
            </h2>
            <p className="mt-2 text-sm text-stone-500 font-medium">
              សូមបំពេញព័ត៌មានខាងក្រោមដើម្បីចូលទៅកាន់គណនីរបស់អ្នក
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={submit}>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-stone-400 uppercase tracking-wider mb-1">
                  អាសយដ្ឋានអ៊ីមែល
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  placeholder="name@example.com"
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-stone-200 placeholder-stone-400 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:border-stone-950 text-sm transition-all bg-stone-50/50"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-black text-stone-400 uppercase tracking-wider mb-1">
                  លេខកូដសម្ងាត់
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  placeholder="••••••••"
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-stone-200 placeholder-stone-400 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:border-stone-950 text-sm transition-all bg-stone-50/50"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <div className="mt-2 text-right">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-xs font-bold text-stone-600 hover:text-stone-950 transition"
                  >
                    {showPassword ? "លាក់លេខសម្ងាត់" : "បង្ហាញលេខសម្ងាត់"}
                  </button>
                </div>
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
                {loading ? "កំពុងផ្ទៀងផ្ទាត់..." : "ចូលប្រើប្រាស់"}
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-stone-500 font-medium">
                មិនទាន់មានគណនីមែនទេ?{" "}
                <span
                  onClick={() => navigate("/register")}
                  className="text-stone-950 hover:underline cursor-pointer font-black"
                >
                  បង្កើតគណនី
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}