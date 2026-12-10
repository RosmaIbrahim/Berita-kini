const PRIMARY_API = 'https://berita-indo-api-next.vercel.app/api';
const BACKUP_API = 'https://api-berita-indonesia-iota.vercel.app';

const CATEGORY_MAP = {
  beranda: { cnn: 'terbaru', antara: 'terkini' },
  terbaru: { cnn: 'terbaru', antara: 'terkini' },
  kesehatan: { cnn: 'gaya-hidup', antara: 'humaniora' },
  otomotif: { cnn: 'teknologi', antara: 'tekno' },
  politik: { cnn: 'nasional', antara: 'politik' },
  olahraga: { cnn: 'olahraga', antara: 'olahraga' },
  nasional: { cnn: 'nasional', antara: 'warta-bumi' },
  internasional: { cnn: 'internasional', antara: 'dunia' },
  hiburan: { cnn: 'hiburan', antara: 'hiburan' },
  'gaya-hidup': { cnn: 'gaya-hidup', antara: 'lifestyle' },
};

async function fetchWithFallback(source, category) {
  try {
    const res = await fetch(`${PRIMARY_API}/${source}-news/${category}`);
    if (!res.ok) throw new Error('Primary API gagal');
    const json = await res.json();
    return (json.data || []).map((item) => ({
      ...item,
      source: source.toUpperCase(),
      category,
      imageUrl: item.image?.large || item.image?.small || item.image || '',
    }));
  } catch {
    const resBackup = await fetch(`${BACKUP_API}/${source}/${category}`);
    const jsonBackup = await resBackup.json();
    return (jsonBackup.data?.posts || []).map((item) => ({
      title: item.title,
      link: item.link,
      contentSnippet: item.description,
      isoDate: item.pubDate,
      source: source.toUpperCase(),
      category,
      imageUrl: item.thumbnail || '',
    }));
  }
}

export async function getNewsByCategory(menuKey = 'beranda') {
  const normalizedKey = menuKey.toLowerCase().replace(/\s+/g, '-');
  const mapping = CATEGORY_MAP[normalizedKey] || CATEGORY_MAP.beranda;

  const [cnnNews, antaraNews] = await Promise.all([
    fetchWithFallback('cnn', mapping.cnn),
    fetchWithFallback('antara', mapping.antara),
  ]);

  return {
    cnnNews,
    antaraNews,
    combined: [...cnnNews, ...antaraNews],
  };
}
