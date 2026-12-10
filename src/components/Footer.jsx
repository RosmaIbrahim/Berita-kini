import { useState } from 'react';
import { Send, Newspaper } from 'lucide-react';

const TELUSURI_LINKS = [
  'Beranda',
  'Kesehatan',
  'Otomotif',
  'Politik',
  'Olahraga',
  'Nasional',
  'Internasional',
];

export default function Footer({ onSelectCategory }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-[#2C3C4D] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Kolom 1: Brand & Sosmed */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white text-[#2C3C4D] flex items-center justify-center">
                <Newspaper className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Berita Kini</span>
            </div>

            <p className="text-sm text-gray-300">© 2023 Berita Kini. All Rights Reserved.</p>

            <div className="pt-2">
              <p className="text-sm font-semibold mb-3">Ikuti Kami</p>
              <div className="flex items-center gap-3">
                {['YT', 'IG', 'FB'].map((soc) => (
                  <a
                    key={soc}
                    href="#social"
                    onClick={(e) => e.preventDefault()}
                    className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#0090FF] flex items-center justify-center text-xs font-bold transition-colors"
                  >
                    {soc}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom 2: Telusuri */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-4">Telusuri</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {TELUSURI_LINKS.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      if (onSelectCategory) onSelectCategory(item);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Bantuan */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-4">Bantuan</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <a href="#kontak" onClick={(e) => e.preventDefault()} className="hover:text-white">
                  Kontak Kami
                </a>
              </li>
              <li>
                <a href="#laporan" onClick={(e) => e.preventDefault()} className="hover:text-white">
                  Laporan Pembajakan
                </a>
              </li>
              <li>
                <a href="#kebijakan" onClick={(e) => e.preventDefault()} className="hover:text-white">
                  Kebijakan
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Berlangganan */}
          <div className="lg:col-span-4">
            <h3 className="font-bold text-base mb-4">Berlangganan Berita Terbaru</h3>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-white rounded-lg p-1.5 shadow-sm"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukan email"
                className="flex-1 px-3 py-1.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Kirim"
                className="bg-[#0090FF] hover:bg-blue-600 text-white p-2.5 rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-300 mt-2">
                Terima kasih! Email kamu telah terdaftar.
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}