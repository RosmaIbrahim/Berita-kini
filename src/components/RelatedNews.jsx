import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function RelatedNews({ articles = [], currentTitle }) {
  const navigate = useNavigate();

  const related = articles
    .filter((item) => item.title !== currentTitle)
    .slice(0, 3);

  if (!related.length) return null;

  return (
    <section className="mt-14 pt-8 border-t border-gray-100 dark:border-slate-800">
      <div className="flex items-center justify-between mb-7">
        <div className="flex items-center gap-3">
          <span className="w-1 h-6 bg-[#0090FF] rounded-full" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Berita Terkait</h2>
        </div>

        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0090FF] bg-blue-50 hover:bg-blue-100 border border-blue-200 dark:bg-slate-900 dark:border-slate-700 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
        >
          Lihat Semua
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {related.map((item, idx) => (
          <article
            key={item.link || idx}
            onClick={() => {
              navigate('/detail', { state: { article: item, related: articles } });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100 dark:bg-slate-800 mb-3">
              <img
                src={item.imageUrl || 'https://placehold.co/400x260?text=Berita+Kini'}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-snug line-clamp-3 group-hover:text-[#0090FF] transition-colors mb-2">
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
    </section>
  );
}