import { ShoppingBag } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white text-stone-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-stone-950 text-white">
                <ShoppingBag size={18} />
              </div>
              <div>
                <p className="text-base font-black tracking-wide text-stone-950">SABAY SHOP</p>
                <p className="text-xs font-semibold text-stone-400">Modern Khmer Store</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm font-medium leading-6 text-stone-500">
              នាំមកជូននូវផលិតផលដែលមានគុណភាពខ្ពស់ ស្ទាយទាន់សម័យ និងបទពិសោធន៍ទិញទំនិញដ៏រីករាយបំផុត។
            </p>
            
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-stone-400 transition hover:text-stone-950" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="text-stone-400 transition hover:text-stone-950" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.01 3.81.058 2.396.11 3.536 1.247 3.645 3.645.048 1.026.058 1.38.058 3.81 0 2.43-.01 2.784-.058 3.81-.11 2.396-1.247 3.536-3.645 3.645-1.026.048-1.38.058-3.81.058-2.43 0-2.784-.01-3.81-.058-2.397-.11-3.536-1.247-3.645-3.645C2.01 14.784 2 14.43 2 12c0-2.43.01-2.784.058-3.81.11-2.396 1.247-3.536 3.645-3.645.109-.239 1.248-.35 3.645-.35m0-1.722c-2.474 0-2.878.01-3.849.054-2.887.132-4.503 1.748-4.635 4.635C3.78 5.996 3.77 6.4 3.77 8.87c0 2.474.01 2.878.054 3.85.132 2.886 1.748 4.501 4.635 4.634.97.044 1.374.054 3.849.054 2.474 0 2.878-.01 3.85-.054 2.886-.13 4.501-1.748 4.634-4.634.044-.97.054-1.374.054-3.85 0-2.47-0.01-2.874-.054-3.849-.13-2.886-1.748-4.502-4.634-4.635C15.19 1.15 14.787 1.14 12.316 1.14zM12 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zm0 10.16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-stone-950">ទិញទំនិញ</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><a href="#" className="transition hover:text-stone-950">សម្លៀកបំពាក់</a></li>
              <li><a href="#" className="transition hover:text-stone-950">កាតាបស្ពាយ</a></li>
              <li><a href="#" className="transition hover:text-stone-950">ស្បែកជើងប៉ាតា</a></li>
              <li><a href="#" className="transition hover:text-stone-950">គ្រឿងអេឡិចត្រូនិច</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-stone-950">ជំនួយ</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><a href="#" className="transition hover:text-stone-950">តាមដានការដឹកជញ្ជូន</a></li>
              <li><a href="#" className="transition hover:text-stone-950">គោលការណ៍ប្តូរទំនិញ</a></li>
              <li><a href="#" className="transition hover:text-stone-950">សំណួរដែលសួរញឹកញាប់</a></li>
              <li><a href="#" className="transition hover:text-stone-950">ទាក់ទងមកយើង</a></li>
            </ul>
          </div>

          {/* Location / Payment Column */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-stone-950">ភាសា / រូបិយប័ណ្ណ</h3>
            <div className="mt-4 flex flex-col gap-2">
              <select className="w-full max-w-36 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white">
                <option>ភាសាខ្មែរ (KH)</option>
                <option>English (US)</option>
              </select>
              <select className="w-full max-w-36 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white">
                <option>USD ($)</option>
                <option>KHR (៛)</option>
              </select>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-stone-200 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold text-stone-400">
            &copy; 2026 SABAY SHOP. រក្សាសិទ្ធិគ្រប់យ៉ាង។
          </p>
          
          <div className="flex items-center gap-2 text-[10px] font-black text-stone-400 tracking-wider">
            <span className="rounded-md border border-stone-200 px-1.5 py-0.5 bg-stone-50">KHQR</span>
            <span className="rounded-md border border-stone-200 px-1.5 py-0.5 bg-stone-50">VISA</span>
            <span className="rounded-md border border-stone-200 px-1.5 py-0.5 bg-stone-50">MASTER</span>
          </div>
        </div>
      </div>
    </footer>
  );
}