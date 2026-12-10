import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import PopularSection from '../components/PopularSection';
import RecommendationGrid from '../components/RecommendationGrid';
import PromoBanner from '../components/PromoBanner';
import Footer from '../components/Footer';
import { getNewsByCategory } from '../services/newsApi';

export default function HomePage() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(
    location.state?.category || 'Beranda'
  );
  const [newsData, setNewsData] = useState({
    cnnNews: [],
    antaraNews: [],
    combined: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getNewsByCategory(activeCategory)
      .then((data) => {
        if (isMounted) setNewsData(data);
      })
      .catch((err) => console.error('Gagal memuat berita:', err))
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      <main className="flex-1">
        <HeroSection articles={newsData.cnnNews} loading={loading} />
        <PopularSection articles={newsData.antaraNews} loading={loading} />
        <RecommendationGrid articles={newsData.combined} loading={loading} />
        <PromoBanner />
      </main>

      <Footer onSelectCategory={(cat) => setActiveCategory(cat)} />
    </div>
  );
}