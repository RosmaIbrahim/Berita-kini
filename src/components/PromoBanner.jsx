import { useState } from 'react';

const PROMO_SLIDES = [
  {
    id: 1,
    title: 'Petualangan Eksplorasi bersama Malaka',
    subtitle:
      'Nikmati pengalaman liburan tak terlupakan ke berbagai destinasi eksotis dengan paket wisata pilihan terbaik.',
    bgGradient: 'from-[#00A86B] to-[#008253]',
    cards: [
      {
        label: 'Wisata Pantai',
        image:
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Jelajah Pegunungan',
        image:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Kuliner & Budaya',
        image:
          'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80',
      },
    ],
  },
  {
    id: 2,
    title: 'Liburan Hemat Akhir Pekan ke Bali & Lombok',
    subtitle:
      'Dapatkan promo spesial penginapan dan tur harian untuk menemani waktu santai bersama keluarga.',
    bgGradient: 'from-[#0090FF] to-[#0066CC]',
    cards: [
      {
        label: 'Paket Resort',
        image:
          'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Island Hopping',
        image:
          'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Sunset Cruise',
        image:
          'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80',
      },
    ],
  },
  {
    id: 3,
    title: 'Jelajahi Pesona Alam Nusantara',
    subtitle:
      'Temukan rekomendasi destinasi tersembunyi dari Sabang sampai Merauke dengan panduan perjalanan lengkap.',
    bgGradient: 'from-[#F97316] to-[#EA580C]',
    cards: [
      {
        label: 'Raja Ampat',
        image:
          'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Bromo Tengger',
        image:
          'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=400&q=80',
      },
      {
        label: 'Labuan Bajo',
        image:
          'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?auto=format&fit=crop&w=400&q=80',
      },
    ],
  },
];

export default function PromoBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = PROMO_SLIDES[activeSlide];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div
        className={`bg-gradient-to-r ${current.bgGradient} rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-md transition-all duration-500`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Teks Promo Kiri */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              {current.title}
            </h2>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              {current.subtitle}
            </p>
          </div>

          {/* 3 Kartu Gambar Miring + Efek Zoom */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-5 items-center">
            {current.cards.map((card, i) => (
              <div
                key={card.label}
                className={`group bg-white p-2 rounded-2xl shadow-lg text-gray-800 transition-all duration-300 hover:scale-105 hover:rotate-0 cursor-pointer ${
                  i === 0
                    ? '-rotate-3'
                    : i === 1
                    ? 'translate-y-2'
                    : 'rotate-3'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl mb-2">
                  <img
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-center text-gray-700 truncate">
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex items-center justify-center gap-2 mt-5">
        {PROMO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setActiveSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              activeSlide === idx ? 'w-6 bg-[#0090FF]' : 'w-2 bg-gray-300 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </section>
  );
}