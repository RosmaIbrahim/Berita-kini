import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { formatDate } from '../utils/formatDate';
import SkeletonCard from './SkeletonCard';

const ITEMS_PER_PAGE = 8;

export default function RecommendationGrid({ articles = [], loading }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, articles]);

  const filteredArticles = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const keyword = searchQuery.toLowerCase();
    return articles.filter(
      (item) =>
        item.title?.toLowerCase().includes(keyword) ||
        item.contentSnippet?.toLowerCase().includes(keyword)
    );
  }, [articles, searchQuery]);

  const totalResults = filteredArticles.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleOpenDetail = (article) => {
    navigate('/detail', { state: { article, related: articles } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="w-1 h-6 bg-[#0090FF] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Rekomendasi Untuk Anda
          </h2>
        </div>

        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari disini..."
            className="w-full pl-4 pr-10 py-2.5 text-sm border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-gray-400 rounded-lg focus:outline-none focus:border-[#0090FF] transition-colors"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Grid Kartu Berita (4 kolom x 2 baris) */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : currentItems.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-50 dark:bg-slate-900 dark:text-gray-400 rounded-2xl">
          Tidak ditemukan berita dengan kata kunci "{searchQuery}".
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {currentItems.map((item, idx) => (
            <article
              key={item.link || idx}
              onClick={() => handleOpenDetail(item)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100 dark:bg-slate-800 mb-3.5">
                <img
                  src={item.imageUrl || 'https://placehold.co/400x260?text=Berita+Kini'}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3 className="text-[15px] font-bold text-gray-900 dark:text-gray-100 leading-snug line-clamp-3 group-hover:text-[#0090FF] transition-colors mb-2.5">
                {item.title}
              </h3>

              <div className="mt-auto flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#0090FF] capitalize">
                  {item.category || 'Nasional'}
                </span>
                <span className="text-gray-300 dark:text-slate-700">•</span>
                <span className="text-gray-500 dark:text-gray-400">
                  {formatDate(item.isoDate)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Footer Pagination */}
      {!loading && totalResults > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-4 text-sm text-gray-500 dark:text-gray-400">
          <div>
            Showing{' '}
            <span className="font-medium text-gray-800 dark:text-white">{startIndex + 1}</span>{' '}
            to{' '}
            <span className="font-medium text-gray-800 dark:text-white">
              {Math.min(startIndex + ITEMS_PER_PAGE, totalResults)}
            </span>{' '}
            of <span className="font-medium text-gray-800 dark:text-white">{totalResults}</span>{' '}
            results
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  Math.abs(page - currentPage) <= 1
              )
              .map((page, index, arr) => (
                <div key={page} className="flex items-center gap-1.5">
                  {index > 0 && arr[index - 1] !== page - 1 && (
                    <span className="px-1.5 text-gray-400">...</span>
                  )}
                  <button
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg font-medium transition-colors cursor-pointer ${
                      currentPage === page
                        ? 'bg-[#0090FF] text-white'
                        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {page}
                  </button>
                </div>
              ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}