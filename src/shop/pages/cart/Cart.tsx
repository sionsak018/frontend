import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  CreditCard
} from "lucide-react";
import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";
import { useCart } from "../../../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />

      <Main>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black">កន្ត្រកទិញទំនិញ</h1>
            <p className="mt-1 text-sm font-bold text-stone-500">
              អ្នកមាន {cartCount} មុខទំនិញក្នុងកន្ត្រក
            </p>
          </div>
          <button
            onClick={() => navigate("/shop")}
            className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 transition hover:text-stone-950"
          >
            <ArrowLeft size={18} />
            បន្តការទិញទំនិញ
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[40px] border border-dashed border-stone-300 bg-white py-20 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-stone-100 text-stone-400">
              <ShoppingBag size={40} />
            </div>
            <h2 className="mt-6 text-xl font-black text-stone-950">កន្ត្រករបស់អ្នកនៅទទេ</h2>
            <p className="mt-2 text-stone-500">មិនទាន់មានទំនិញក្នុងកន្ត្រកនៅឡើយទេ។</p>
            <button
              onClick={() => navigate("/shop")}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-stone-950 px-8 py-3 text-sm font-black text-white transition hover:bg-stone-800"
            >
              ទៅកាន់ហាងឥឡូវនេះ
            </button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-8 rounded-[40px] border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <div className="h-32 w-32 overflow-hidden rounded-3xl bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">
                          {item.category}
                        </p>
                        <h3 className="text-lg font-black text-stone-950">{item.name}</h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 transition hover:text-rose-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xl font-black text-stone-950">
                        ${Number(item.price).toFixed(2)}
                      </p>

                      <div className="flex items-center gap-2 rounded-xl border border-stone-100 bg-stone-50 p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="grid h-8 w-8 place-items-center rounded-lg bg-white text-stone-600 shadow-sm transition hover:text-stone-950"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="grid h-8 w-8 place-items-center rounded-lg bg-stone-950 text-white shadow-sm transition hover:bg-stone-800"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm">
                <h2 className="text-xl font-black">សេចក្ដីសង្ខេបការបញ្ជាទិញ</h2>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm font-bold text-stone-500">
                    <span>សរុបផលិតផល</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-500">
                    <span>ថ្លៃដឹកជញ្ជូន</span>
                    <span className="text-green-600 font-black">ឥតគិតថ្លៃ</span>
                  </div>
                  <div className="border-t border-stone-100 pt-4 flex justify-between">
                    <span className="text-lg font-black">សរុបរួម</span>
                    <span className="text-2xl font-black text-stone-950">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-[24px] bg-stone-950 py-4 text-base font-black text-white shadow-xl shadow-stone-950/20 transition hover:bg-stone-800 active:scale-95"
                >
                  <CreditCard size={20} />
                  បន្តទៅកាន់ការទូទាត់
                </button>
              </div>
            </div>
          </div>
        )}
      </Main>

      <Footer />
    </div>
  );
}
