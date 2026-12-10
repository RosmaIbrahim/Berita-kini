import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, ChevronRight, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import PopularSection from '../components/PopularSection';
import CommentSection from '../components/CommentSection';
import RelatedNews from '../components/RelatedNews';
import Footer from '../components/Footer';
import { formatDate } from '../utils/formatDate';
import { getNewsByCategory } from '../services/newsApi';

export default function DetailPage() {
  const location = useLocation();
  const [fallbackNews, setFallbackNews] = useState([]);

  const article = location.state?.article;
  const passedRelated = location.state?.related || [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!passedRelated.length) {
      getNewsByCategory('beranda').then((res) => setFallbackNews(res.combined));
    }
  }, [article, passedRelated.length]);

  const poolArticles = passedRelated.length ? passedRelated : fallbackNews;
  const activeArticle = article || poolArticles[0];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar activeCategory={activeArticle?.category || 'Beranda'} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-[#0090FF]">
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <span className="capitalize text-gray-700 dark:text-gray-200">
            {activeArticle?.category || 'Nasional'}
          </span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400">Detail</span>
        </nav>

        {!activeArticle ? (
          <div className="py-20 text-center text-gray-500 dark:text-gray-400">
            Memuat detail berita...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Kolom Kiri: Konten Berita + Komentar + Terkait */}
            <div className="lg:col-span-8">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
                {activeArticle.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm mb-6">
                <span className="font-semibold text-[#0090FF] capitalize">
                  {activeArticle.category || 'Nasional'}
                </span>
                <span className="text-gray-300 dark:text-slate-700">•</span>
                <span className="text-gray-500 dark:text-gray-400">
                  {formatDate(activeArticle.isoDate)}
                </span>
                {activeArticle.source && (
                  <>
                    <span className="text-gray-300 dark:text-slate-700">•</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-300 rounded text-xs font-medium">
                      Sumber: {activeArticle.source}
                    </span>
                  </>
                )}
              </div>

              {/* Gambar Utama */}
              <figure className="mb-8">
                <div className="overflow-hidden rounded-2xl bg-gray-100 dark:bg-slate-800 aspect-[16/10]">
                  <img
                    src={
                      activeArticle.imageUrl ||
                      'https://placehold.co/800x500?text=Berita+Kini'
                    }
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-gray-400 mt-2.5">
                  {activeArticle.title} ({activeArticle.source || 'Berita Kini'})
                </figcaption>
              </figure>

              {/* Isi Paragraf Berita */}
              <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                <p>{activeArticle.contentSnippet}</p>
                <p>
                  Informasi ini dirangkum dari portal berita{' '}
                  <strong className="text-gray-900 dark:text-white">
                    {activeArticle.source || 'resmi'}
                  </strong>
                  . Untuk membaca liputan lengkap dan pembaruan terkini langsung dari sumber
                  penerbit aslinya, silakan kunjungi tautan artikel di bawah ini.
                </p>

                {activeArticle.link && (
                  <div className="pt-3">
                    <a
                      href={activeArticle.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0090FF] hover:bg-blue-600 text-white text-sm font-semibold rounded-xl transition-colors"
                    >
                      <span>Baca Artikel Asli di {activeArticle.source || 'Portal Berita'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              <CommentSection />

              <RelatedNews
                articles={poolArticles}
                currentTitle={activeArticle.title}
              />
            </div>

            {/* Kolom Kanan: Sidebar Berita Terpopuler */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28">
                <PopularSection articles={poolArticles} vertical />
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}