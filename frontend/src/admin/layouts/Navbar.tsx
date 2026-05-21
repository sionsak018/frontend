import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("roles");
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      {/* Profile / Greeting */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
          {user?.name ? user.name.charAt(0).toUpperCase() : <User size={16} />}
        </div>
        <div>
          <h1 className="font-semibold text-gray-800 text-sm leading-tight">
            {user?.name || "Admin User"}
          </h1>
          
        </div>
      </div>

      {/* Elegant Logout Action */}
      <button
        onClick={logout}
        className="flex items-center gap-2 text-gray-500 hover:text-rose-600 bg-gray-50 hover:bg-rose-50 px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium border border-gray-100"
      >
        <LogOut size={16} />
        Logout
      </button>
    </header>
  );
}