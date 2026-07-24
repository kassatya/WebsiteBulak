import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

/* ── Palet warna per kategori ── */
const KATEGORI_STYLE = {
  Kesenian: {
    badge: 'bg-amber-100 text-amber-700',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
    placeholder: 'from-amber-50 to-amber-100',
    iconColor: 'text-amber-400',
  },
  Budaya: {
    badge: 'bg-rose-100 text-rose-700',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    placeholder: 'from-rose-50 to-rose-100',
    iconColor: 'text-rose-400',
  },
  Edukasi: {
    badge: 'bg-sky-100 text-sky-700',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    placeholder: 'from-sky-50 to-sky-100',
    iconColor: 'text-sky-400',
  },
};

const DEFAULT_STYLE = {
  badge: 'bg-leaf-100 text-leaf-700',
  icon: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
  placeholder: 'from-leaf-50 to-leaf-100',
  iconColor: 'text-leaf-400',
};

const FILTER_TABS = ['Semua', 'Kesenian', 'Budaya', 'Edukasi'];

/* ── Skeleton card ── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-warm-200 bg-white animate-pulse">
      <div className="h-44 bg-warm-100" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-warm-200 rounded-full" />
        <div className="h-4 w-3/4 bg-warm-200 rounded-full" />
        <div className="space-y-1.5">
          <div className="h-3 bg-warm-100 rounded-full" />
          <div className="h-3 bg-warm-100 rounded-full w-5/6" />
        </div>
      </div>
    </div>
  );
}

/* ── Single culture card ── */
function CultureCard({ item }) {
  const style = KATEGORI_STYLE[item.kategori] ?? DEFAULT_STYLE;
  const [imgError, setImgError] = useState(false);
  const showPlaceholder = !item.image || imgError;

  return (
    <div className="group rounded-2xl overflow-hidden border border-warm-200 bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      {/* Gambar / Placeholder */}
      <div className="relative h-44 overflow-hidden">
        {showPlaceholder ? (
          <div className={`w-full h-full bg-gradient-to-br ${style.placeholder} flex items-center justify-center`}>
            <span className={style.iconColor}>{style.icon}</span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.nama}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {/* Badge kategori */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold ${style.badge}`}>
          {item.kategori}
        </span>
      </div>

      {/* Konten */}
      <div className="p-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-2 leading-snug">
          {item.nama}
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-3">
          {item.deskripsi}
        </p>
      </div>
    </div>
  );
}

/* ── Main Section ── */
export default function CultureSection() {
  const { budaya, loading } = useSiteData();
  const [activeFilter, setActiveFilter] = useState('Semua');

  const filtered =
    activeFilter === 'Semua'
      ? (budaya ?? [])
      : (budaya ?? []).filter((item) => item.kategori === activeFilter);

  // Cek kategori yang benar-benar ada di data
  const availableKategori = new Set((budaya ?? []).map((b) => b.kategori));
  const visibleTabs = FILTER_TABS.filter(
    (tab) => tab === 'Semua' || availableKategori.has(tab)
  );

  return (
    <section id="budaya" className="py-16 md:py-24 bg-white border-b border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-xl mb-10">
          <p className="text-xs text-leaf-600 font-medium uppercase tracking-widest mb-2">
            Warisan & Pembelajaran
          </p>
          <h2 className="text-2xl md:text-[1.7rem] font-semibold text-leaf-900">
            Edukasi &amp; Kesenian Budaya
          </h2>
          <p className="mt-3 text-sm text-gray-500 font-light leading-relaxed">
            Padukuhan Bulak aktif melestarikan kesenian tradisional dan mengembangkan
            program edukasi untuk masyarakat lintas generasi.
          </p>
        </div>

        {/* Filter Tabs */}
        {visibleTabs.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {visibleTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                  activeFilter === tab
                    ? 'bg-leaf-700 text-white border-leaf-700 shadow-sm'
                    : 'bg-white text-gray-500 border-warm-200 hover:border-leaf-400 hover:text-leaf-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {/* Grid Kartu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.length > 0
            ? filtered.map((item) => <CultureCard key={item.id} item={item} />)
            : (
              <div className="col-span-full text-center py-16 text-gray-400">
                <svg className="w-10 h-10 mx-auto mb-3 text-warm-200" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium">Belum ada data untuk kategori ini.</p>
              </div>
            )}
        </div>
      </div>
    </section>
  );
}
