import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Newspaper } from 'lucide-react';

const MENU_ITEMS = [
  'Beranda',
  'Kesehatan',
  'Otomotif',
  'Politik',
  'Olahraga',
  'Nasional',
  'Internasional',
];

export default function Navbar({ activeCategory, onSelectCategory }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (category) => {
    if (onSelectCategory) onSelectCategory(category);
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { category } });
    }
  };

  return (
    <>
      {/* Backdrop Overlay saat menu mobile terbuka */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] md:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0090FF] text-white shadow-md'
            : 'bg-white text-gray-700 border-b border-gray-100 dark:bg-slate-900 dark:text-gray-200 dark:border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Berita Kini */}
          <Link
            to="/"
            onClick={() => handleCategoryClick('Beranda')}
            className="flex items-center gap-3 group"
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                isScrolled ? 'bg-white text-[#0090FF]' : 'bg-[#0090FF] text-white'
              }`}
            >
              <Newspaper className="w-5 h-5" />
            </div>
            <span
              className={`font-bold text-xl tracking-tight ${
                isScrolled ? 'text-white' : 'text-gray-900 dark:text-white'
              }`}
            >
              Berita Kini
            </span>
          </Link>

          {/* Menu Desktop + Tombol Dark Mode */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6">
              {MENU_ITEMS.map((item) => {
                const isActive =
                  (activeCategory || 'Beranda').toLowerCase() === item.toLowerCase();
                return (
                  <button
                    key={item}
                    onClick={() => handleCategoryClick(item)}
                    className={`text-sm font-medium transition-colors cursor-pointer ${
                      isScrolled
                        ? isActive
                          ? 'text-white font-bold underline underline-offset-8 decoration-2'
                          : 'text-white/85 hover:text-white'
                        : isActive
                        ? 'text-[#0090FF] font-semibold'
                        : 'text-gray-600 hover:text-[#0090FF] dark:text-gray-300 dark:hover:text-[#0090FF]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </nav>

            {/* Tombol Toggle Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled
                  ? 'bg-white/15 hover:bg-white/25 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-yellow-400'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Tombol Mobile (Dark Mode + Hamburger) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled
                  ? 'bg-white/15 hover:bg-white/25 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-yellow-400'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled
                  ? 'hover:bg-white/15 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Dropdown Menu Mobile */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden px-4 pt-3 pb-5 space-y-1.5 border-t shadow-xl ${
              isScrolled
                ? 'bg-[#0090FF] border-white/20 text-white'
                : 'bg-white border-gray-100 text-gray-700 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-200'
            }`}
          >
            {MENU_ITEMS.map((item) => {
              const isActive =
                (activeCategory || 'Beranda').toLowerCase() === item.toLowerCase();
              return (
                <button
                  key={item}
                  onClick={() => handleCategoryClick(item)}
                  className={`block w-full text-left py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isScrolled
                      ? isActive
                        ? 'bg-white text-[#0090FF] font-bold shadow-xs'
                        : 'text-white/90 hover:bg-white/15 hover:text-white'
                      : isActive
                      ? 'bg-blue-50 text-[#0090FF] font-semibold dark:bg-slate-800 dark:text-[#0090FF]'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-[#0090FF] dark:text-gray-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}