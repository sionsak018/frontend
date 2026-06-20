import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Sparkles, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useTranslation } from "react-i18next";

interface Slide {
  id: number;
  title: string;
  title_km?: string;
  subtitle: string;
  subtitle_km?: string;
  image: string;
  link: string;
}

export default function AutoSlider() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const isKm = i18n.language === "km";

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await api.get("/shop/slides");
        setSlides(res.data);
      } catch (error) {
        console.error("Failed to fetch slides", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSlides();
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, slides.length]);

  if (loading) {
    return <div className="h-[600px] w-full animate-pulse rounded-5xl bg-stone-100" />;
  }

  if (slides.length === 0) return null;

  return (
    <div className="group relative h-[600px] w-full overflow-hidden rounded-[48px] bg-stone-950 shadow-2xl">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
            index === current ? "opacity-100 scale-100" : "opacity-0 scale-110 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover opacity-70 transition-transform duration-[2000ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-center gap-8 px-12 sm:px-24">
            <div className={`inline-flex w-fit items-center gap-2 rounded-full bg-amber-500/20 px-6 py-3 text-xs font-black uppercase tracking-[0.2em] backdrop-blur-xl text-amber-400 border border-amber-500/20 transition-all duration-700 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <Sparkles size={14} className="animate-pulse" />
              {isKm && slide.subtitle_km ? slide.subtitle_km : slide.subtitle}
            </div>

            <h1 className={`max-w-4xl text-6xl font-black leading-[1.05] bg-gradient-to-br from-white via-amber-200 to-amber-500 bg-clip-text text-transparent sm:text-8xl tracking-tighter transition-all duration-1000 delay-500 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              {isKm && slide.title_km ? slide.title_km : slide.title}
            </h1>

            <div className={`transition-all duration-700 delay-700 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <button
                onClick={() => slide.link && navigate(slide.link)}
                className="group/btn relative inline-flex items-center gap-4 overflow-hidden rounded-2xl bg-white px-10 py-5 text-base font-black text-stone-950 transition hover:bg-white hover:pr-12 active:scale-95 shadow-xl"
              >
                <span>{t('shop.shop_collection')}</span>
                <ArrowUpRight size={20} className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === current ? "w-10 bg-white" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-2xl bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-stone-950 opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-2xl bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-stone-950 opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
