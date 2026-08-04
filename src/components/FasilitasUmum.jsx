import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

/* ── Ikon & warna per kategori ── */
const KATEGORI_STYLE = {
  Pemerintahan: {
    badge: 'bg-indigo-100 text-indigo-700',
    placeholder: 'from-indigo-50 to-indigo-100',
    iconColor: 'text-indigo-400',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  Ibadah: {
    badge: 'bg-emerald-100 text-emerald-700',
    placeholder: 'from-emerald-50 to-emerald-100',
    iconColor: 'text-emerald-400',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0v18M3 12h18" />
      </svg>
    ),
  },
  Kesehatan: {
    badge: 'bg-red-100 text-red-700',
    placeholder: 'from-red-50 to-red-100',
    iconColor: 'text-red-400',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-7.5 3h15a2.25 2.25 0 002.25-2.25v-10.5A2.25 2.25 0 0016.5 3h-15A2.25 2.25 0 001.5 5.25v10.5A2.25 2.25 0 003.75 18z" />
      </svg>
    ),
  },
  Olahraga: {
    badge: 'bg-orange-100 text-orange-700',
    placeholder: 'from-orange-50 to-orange-100',
    iconColor: 'text-orange-400',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.5 4-1.5 14 0 18M3 12c4-1.5 14-1.5 18 0" />
      </svg>
    ),
  },
  Pertanian: {
    badge: 'bg-lime-100 text-lime-700',
    placeholder: 'from-lime-50 to-lime-100',
    iconColor: 'text-lime-500',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 0C9.515 6 7.5 8.015 7.5 10.5c0 1.98 1.166 3.685 2.857 4.5H12m0-9c2.485 0 4.5 2.015 4.5 4.5 0 1.98-1.166 3.685-2.857 4.5H12m0 0v7.5" />
      </svg>
    ),
  },
  Umum: {
    badge: 'bg-slate-100 text-slate-700',
    placeholder: 'from-slate-50 to-slate-100',
    iconColor: 'text-slate-400',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
};

const DEFAULT_STYLE = {
  badge: 'bg-gray-100 text-gray-700',
  placeholder: 'from-gray-50 to-gray-100',
  iconColor: 'text-gray-400',
  icon: (
    <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
};

/* ── Modal detail fasilitas ── */
function FasilitasModal({ item, onClose }) {
  if (!item) return null;
  const style = KATEGORI_STYLE[item.kategori] ?? DEFAULT_STYLE;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="relative bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'overlayFadeIn 0.2s ease' }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
          aria-label="Tutup"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className={`relative h-44 bg-gradient-to-br ${style.placeholder} flex items-center justify-center overflow-hidden shrink-0`}>
          {item.image ? (
            <img src={item.image} alt={item.nama} className="w-full h-full object-cover" />
          ) : (
            <span className={style.iconColor}>{style.icon}</span>
          )}
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold ${style.badge}`}>
            {item.kategori}
          </span>
        </div>

        {/* Body */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">{item.nama}</h3>
          <p className="text-sm text-gray-500 leading-relaxed font-light whitespace-pre-line">
            {item.deskripsi}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Skeleton card ── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-warm-200 bg-white animate-pulse">
      <div className="h-40 bg-warm-100" />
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

/* ── Single fasilitas card ── */
function FasilitasCard({ item, onClick }) {
  const style = KATEGORI_STYLE[item.kategori] ?? DEFAULT_STYLE;
  const [imgError, setImgError] = useState(false);
  const showPlaceholder = !item.image || imgError;

  return (
    <div
      className="group rounded-2xl overflow-hidden border border-warm-200 bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Gambar / Placeholder */}
      <div className="relative h-40 overflow-hidden">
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
        <h3 className="text-sm font-semibold text-gray-800 mb-2 leading-snug">{item.nama}</h3>
        <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-3">{item.deskripsi}</p>
      </div>
    </div>
  );
}

/* ── Main Section ── */
export default function FasilitasUmum() {
  const { fasilitasUmum, loading } = useSiteData();
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Semua');

  const list = fasilitasUmum ?? [];

  // Kategori yang tersedia di data
  const availableKategori = ['Semua', ...new Set(list.map((f) => f.kategori))];

  const filtered =
    activeFilter === 'Semua' ? list : list.filter((f) => f.kategori === activeFilter);

  return (
    <section id="fasilitas" className="py-16 md:py-24 bg-warm-50 border-b border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-xl mb-10">
          <p className="text-xs text-leaf-600 font-medium uppercase tracking-widest mb-2">
            Infrastruktur &amp; Layanan
          </p>
          <h2 className="text-2xl md:text-[1.7rem] font-semibold text-leaf-900">
            Fasilitas Umum
          </h2>
          <p className="mt-3 text-sm text-gray-500 font-light leading-relaxed">
            Berbagai fasilitas umum yang tersedia di Padukuhan Bulak untuk mendukung
            kebutuhan warga sehari-hari, mulai dari pelayanan pemerintahan, ibadah,
            kesehatan, hingga sarana olahraga.
          </p>
        </div>

        {/* Filter Tabs */}
        {availableKategori.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {availableKategori.map((tab) => (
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
            ? filtered.map((item) => (
                <FasilitasCard
                  key={item.id}
                  item={item}
                  onClick={() => setSelected(item)}
                />
              ))
            : (
              <div className="col-span-full text-center py-16 text-gray-400">
                <svg className="w-10 h-10 mx-auto mb-3 text-warm-200" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium">Belum ada data fasilitas.</p>
              </div>
            )}
        </div>
      </div>

      {/* Modal Detail */}
      <FasilitasModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
