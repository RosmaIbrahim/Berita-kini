import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function PopularSection({ articles = [], loading, vertical = false }) {
  const navigate = useNavigate();
  const topThree = articles.slice(0, 3);

  const handleOpenDetail = (article) => {
    navigate('/detail', { state: { article, related: articles } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className={vertical ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'}>
      {/* Judul dengan garis biru di kiri */}
      <div className="flex items-center gap-3 mb-7">
        <span className="w-1 h-6 bg-[#0090FF] rounded-full" />
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
          Berita Terpopuler
        </h2>
      </div>

      {loading ? (
        <div className={`grid gap-6 ${vertical ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex gap-4 animate-pulse">
              <div className="w-28 h-24 bg-gray-200 dark:bg-slate-800 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-2/3" />
                <div className="h-3 bg-gray-200 dark:bg-slate-800 rounded w-1/2 mt-3" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            vertical
              ? 'grid-cols-1 divide-y divide-gray-100 dark:divide-slate-800'
              : 'grid-cols-1 md:grid-cols-3 md:divide-x md:divide-gray-100 dark:md:divide-slate-800'
          }`}
        >
          {topThree.map((item, idx) => (
            <article
              key={item.link || idx}
              onClick={() => handleOpenDetail(item)}
              className={`group flex items-start gap-4 cursor-pointer ${
                vertical ? 'pt-5 first:pt-0' : 'md:pl-6 first:pl-0'
              }`}
            >
              {/* Thumbnail + Badge Nomor */}
              <div className="relative w-28 h-24 sm:w-32 sm:h-24 shrink-0">
                <img
                  src={item.imageUrl || 'https://placehold.co/300x240?text=News'}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-xl bg-gray-100 dark:bg-slate-800 group-hover:brightness-95 transition"
                />
                <span className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-[#1E293B] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  {idx + 1}
                </span>
              </div>

              {/* Judul & Meta */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-gray-100 leading-snug line-clamp-3 group-hover:text-[#0090FF] transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 mt-2.5 text-xs">
                  <span className="font-semibold text-[#0090FF] capitalize">
                    {item.category || 'Nasional'}
                  </span>
                  <span className="text-gray-300 dark:text-slate-700">•</span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {formatDate(item.isoDate)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}