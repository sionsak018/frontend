import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Replaced standard bg-gray-100 with a more subtle, premium slate gray
    <div className="min-h-screen bg-slate-50/50 text-gray-900 font-sans">
      
      {/* Sidebar (Fixed position) */}
      <Sidebar />

      {/* Main Container: Offset by pl-64 to clear the fixed sidebar smoothly */}
      <div className="pl-64 flex flex-col min-h-screen">
        
        {/* Navbar */}
        <Navbar />

        {/* Page Content Viewport */}
        <main className="flex-1 p-8 md:p-10 transition-all duration-300">
          {children}
        </main>

      </div>

    </div>
  );
}