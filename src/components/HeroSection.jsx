import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate } from '../utils/formatDate';

export default function HeroSection({ articles = [], loading }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const slides = articles.slice(0, 5);

  useEffect(() => {
    setCurrentIndex(0);
  }, [articles]);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="h-4 w-20 bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-10 w-full bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-10 w-3/4 bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-20 w-full bg-gray-200 dark:bg-slate-800 rounded" />
          </div>
          <div className="lg:col-span-7">
            <div className="w-full h-80 sm:h-96 bg-gray-200 dark:bg-slate-800 rounded-2xl" />
          </div>
        </div>
      </section>
    );
  }

  if (!slides.length) return null;

  const currentArticle = slides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleReadMore = () => {
    navigate('/detail', { state: { article: currentArticle, related: articles } });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Kolom Teks Kiri */}
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">
            Headline
          </span>
          <h1
            onClick={handleReadMore}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-tight hover:text-[#0090FF] transition-colors cursor-pointer"
          >
            {currentArticle.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-3">
            {currentArticle.contentSnippet}
          </p>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 pt-1">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>{formatDate(currentArticle.isoDate, true)}</span>
          </div>

          <div className="pt-2">
            <button
              onClick={handleReadMore}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0090FF] hover:text-blue-700 transition-colors cursor-pointer"
            >
              <span>Baca Selengkapnya</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Kolom Gambar Kanan */}
        <div className="lg:col-span-7">
          <div
            onClick={handleReadMore}
            className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-gray-100 dark:bg-slate-800 cursor-pointer group shadow-sm"
          >
            <img
              src={currentArticle.imageUrl || 'https://placehold.co/800x500?text=Berita+Kini'}
              alt={currentArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Kontrol Pagination Slider (< 1 dari 5 >) */}
      <div className="flex items-center justify-center gap-5 mt-8 text-sm text-gray-500 dark:text-gray-400 select-none">
        <button
          onClick={handlePrev}
          className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          aria-label="Sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3 font-medium">
          <span className="text-gray-900 dark:text-white font-semibold">{currentIndex + 1}</span>
          <span>dari</span>
          <span>{slides.length}</span>
        </div>
        <button
          onClick={handleNext}
          className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          aria-label="Selanjutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}