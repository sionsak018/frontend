import { ShoppingBag } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-stone-200/60 bg-white text-stone-600">
      <div className="mx-auto max-w-[1700px] px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-stone-950 text-white shadow-xl shadow-stone-950/20">
                <ShoppingBag size={20} />
              </div>
              <div>
                <p className="text-xl font-black tracking-tight text-stone-950">ONLINE SHOP</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Premium Khmer Store</p>
              </div>
            </div>
            <p className="mt-8 max-w-sm text-base font-medium leading-relaxed text-stone-500">
              Elevating your lifestyle with curated collections, exceptional quality, and a seamless shopping experience tailored for the modern individual.
            </p>
            
            <div className="mt-10 flex gap-5">
              <a href="#" className="grid h-10 w-10 place-items-center rounded-full bg-stone-50 text-stone-400 transition hover:bg-stone-950 hover:text-white" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="grid h-10 w-10 place-items-center rounded-full bg-stone-50 text-stone-400 transition hover:bg-stone-950 hover:text-white" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.01 3.81.058 2.396.11 3.536 1.247 3.645 3.645.048 1.026.058 1.38.058 3.81 0 2.43-.01 2.784-.058 3.81-.11 2.396-1.247 3.536-3.645 3.645-1.026.048-1.38.058-3.81.058-2.43 0-2.784-.01-3.81-.058-2.397-.11-3.536-1.247-3.645-3.645C2.01 14.784 2 14.43 2 12c0-2.43.01-2.784.058-3.81.11-2.396 1.247-3.536 3.645-3.645.109-.239 1.248-.35 3.645-.35m0-1.722c-2.474 0-2.878.01-3.849.054-2.887.132-4.503 1.748-4.635 4.635C3.78 5.996 3.77 6.4 3.77 8.87c0 2.474.01 2.878.054 3.85.132 2.886 1.748 4.501 4.635 4.634.97.044 1.374.054 3.849.054 2.474 0 2.878-.01 3.85-.054 2.886-.13 4.501-1.748 4.634-4.634.044-.97.054-1.374.054-3.85 0-2.47-0.01-2.874-.054-3.849-.13-2.886-1.748-4.502-4.634-4.635C15.19 1.15 14.787 1.14 12.316 1.14zM12 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zm0 10.16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950">Shop</h3>
              <ul className="mt-8 space-y-4 text-sm font-bold">
                <li><a href="#" className="transition-colors hover:text-stone-950">Apparel</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Accessories</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Footwear</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Gadgets</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950">Company</h3>
              <ul className="mt-8 space-y-4 text-sm font-bold">
                <li><a href="#" className="transition-colors hover:text-stone-950">About Us</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Sustainability</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Careers</a></li>
                <li><a href="#" className="transition-colors hover:text-stone-950">Press</a></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950">Language</h3>
              <div className="mt-8 flex flex-col gap-3">
                <button className="flex items-center justify-between rounded-xl border border-stone-100 bg-stone-50 px-4 py-3 text-xs font-bold text-stone-700 transition hover:border-stone-200">
                  English (US)
                  <span className="text-[10px] text-stone-400">USD</span>
                </button>
                <button className="flex items-center justify-between rounded-xl border border-stone-100 bg-white px-4 py-3 text-xs font-bold text-stone-400 transition hover:border-stone-200">
                  ភាសាខ្មែរ (KH)
                  <span className="text-[10px] text-stone-300">KHR</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-24 flex flex-col gap-8 border-t border-stone-100 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold text-stone-400">
            &copy; 2026 ONLINE SHOP. All rights reserved. Built with passion.
          </p>
          
          <div className="flex items-center gap-6 opacity-40 grayscale transition hover:opacity-100 hover:grayscale-0">
            <span className="text-[10px] font-black tracking-widest">KHQR</span>
            <span className="text-[10px] font-black tracking-widest">VISA</span>
            <span className="text-[10px] font-black tracking-widest">MASTERCARD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
