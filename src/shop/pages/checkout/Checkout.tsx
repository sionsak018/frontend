import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  Lock
} from "lucide-react";
import Navbar from "../../layouts/Navbar";
import Main from "../../layouts/Main";
import Footer from "../../layouts/Footer";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [formData, setFormData] = useState({
    email: user?.email || "",
    name: user?.name || "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // ✅ Ensure user is logged in before processing
    const token = localStorage.getItem("token");
    if (!token) {
      alert("សូមចូលគណនីរបស់អ្នកជាមុនសិន ដើម្បីបន្តការបង់ប្រាក់។");
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }

    setProcessing(true);

    try {
      // Mock API call to process order
      // In a real app, you would send cart items and payment token to backend
      await new Promise(resolve => setTimeout(resolve, 2000));

      const orderData = {
        email: formData.email,
        name: formData.name,
        address: formData.address,
        city: formData.city,
        zip: formData.zip,
        items: cart.map(item => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: cartTotal
      };

      console.log("Order Processed:", orderData);

      // Send real data to backend
      await api.post("/shop/orders", orderData);

      setCompleted(true);
      clearCart();
    } catch (error) {
      console.error("Payment failed", error);
      alert("ការទូទាត់បរាជ័យ។ សូមព្យាយាមម្ដងទៀត។");
    } finally {
      setProcessing(false);
    }
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
        <Navbar />
        <Main>
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 size={60} />
            </div>
            <h1 className="mt-8 text-4xl font-black">ការទិញទំនិញជោគជ័យ!</h1>
            <p className="mt-4 text-lg font-medium text-stone-600 max-w-md">
              អរគុណសម្រាប់ការបញ្ជាទិញ។ យើងនឹងផ្ញើអ៊ីមែលបញ្ជាក់ជូនអ្នកក្នុងពេលឆាប់ៗនេះ។
            </p>
            <button
              onClick={() => navigate("/shop")}
              className="mt-10 rounded-2xl bg-stone-950 px-10 py-4 text-base font-black text-white transition hover:bg-stone-800"
            >
              ត្រឡប់ទៅហាងវិញ
            </button>
          </div>
        </Main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-stone-950">
      <Navbar />

      <Main>
        <div className="mb-8">
          <button
            onClick={() => navigate("/cart")}
            className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 transition hover:text-stone-950"
          >
            <ArrowLeft size={18} />
            ត្រឡប់ទៅកន្ត្រកវិញ
          </button>
          <h1 className="mt-4 text-3xl font-black">ការទូទាត់</h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Checkout Form */}
          <form onSubmit={handleProcessPayment} className="space-y-8">
            <section>
              <h2 className="mb-4 text-xl font-black flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-stone-950 text-[10px] text-white">1</span>
                ព័ត៌មានទំនាក់ទំនង
              </h2>
              <div className="space-y-4">
                <input
                  type="email"
                  name="email"
                  placeholder="អ៊ីមែល"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="h-14 w-full rounded-2xl border border-stone-200 bg-white px-6 text-sm font-bold outline-none transition focus:border-stone-950"
                />
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-black flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-stone-950 text-[10px] text-white">2</span>
                អាសយដ្ឋានដឹកជញ្ជូន
              </h2>
              <div className="grid gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="ឈ្មោះអ្នកទទួល"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="h-14 w-full rounded-2xl border border-stone-200 bg-white px-6 text-sm font-bold outline-none transition focus:border-stone-950"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="អាសយដ្ឋាន (ផ្ទះលេខ, ផ្លូវ...)"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="h-14 w-full rounded-2xl border border-stone-200 bg-white px-6 text-sm font-bold outline-none transition focus:border-stone-950"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="ទីក្រុង/ខេត្ត"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    className="h-14 w-full rounded-2xl border border-stone-200 bg-white px-6 text-sm font-bold outline-none transition focus:border-stone-950"
                  />
                  <input
                    type="text"
                    name="zip"
                    placeholder="លេខកូដប្រៃសណីយ៍"
                    required
                    value={formData.zip}
                    onChange={handleInputChange}
                    className="h-14 w-full rounded-2xl border border-stone-200 bg-white px-6 text-sm font-bold outline-none transition focus:border-stone-950"
                  />
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-black flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-stone-950 text-[10px] text-white">3</span>
                ព័ត៌មានកាត
              </h2>
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-sm font-bold text-stone-500">
                    <Lock size={16} />
                    Secure payment
                  </div>
                  <div className="flex gap-2">
                    <div className="h-6 w-10 rounded bg-stone-100"></div>
                    <div className="h-6 w-10 rounded bg-stone-100"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative">
                    <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="លេខកាត"
                      required
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="h-14 w-full rounded-2xl border border-stone-200 bg-stone-50 pl-14 pr-6 text-sm font-bold outline-none transition focus:border-stone-950 focus:bg-white"
                    />
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM / YY"
                      required
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className="h-14 w-full rounded-2xl border border-stone-200 bg-stone-50 px-6 text-sm font-bold outline-none transition focus:border-stone-950 focus:bg-white"
                    />
                    <input
                      type="password"
                      name="cvc"
                      placeholder="CVC"
                      required
                      value={formData.cvc}
                      onChange={handleInputChange}
                      className="h-14 w-full rounded-2xl border border-stone-200 bg-stone-50 px-6 text-sm font-bold outline-none transition focus:border-stone-950 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={processing || cart.length === 0}
              className="flex w-full items-center justify-center gap-3 rounded-[24px] bg-stone-950 py-5 text-lg font-black text-white shadow-xl shadow-stone-950/20 transition hover:bg-stone-800 active:scale-95 disabled:opacity-50 disabled:active:scale-100"
            >
              {processing ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  កំពុងដំណើរការ...
                </>
              ) : (
                <>
                  បង់ប្រាក់ឥឡូវនេះ (${cartTotal.toFixed(2)})
                </>
              )}
            </button>
            <p className="text-center text-xs font-bold text-stone-400">
              ដោយបន្ត អ្នកយល់ព្រមនឹងលក្ខខណ្ឌនៃការប្រើប្រាស់របស់យើង។
            </p>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-[40px] border border-stone-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-black">សេចក្ដីសង្ខេប</h2>

              <div className="mt-8 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="mb-4 flex items-center gap-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-stone-100 bg-stone-50">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-stone-950 text-[10px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col">
                      <h4 className="text-sm font-bold text-stone-950 line-clamp-1">{item.name}</h4>
                      <p className="text-xs font-bold text-stone-400">${Number(item.price).toFixed(2)}</p>
                    </div>
                    <p className="text-sm font-black text-stone-950">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-stone-100 pt-6">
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

              <div className="mt-8 rounded-2xl bg-stone-50 p-4">
                <div className="flex items-center gap-3 text-stone-600">
                  <ShieldCheck size={20} />
                  <div>
                    <p className="text-xs font-black uppercase">Guarantee</p>
                    <p className="text-[10px] font-bold">ទូទាត់ប្រកបដោយសុវត្ថិភាព និងទំនុកចិត្ត</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Main>

      <Footer />
    </div>
  );
}
