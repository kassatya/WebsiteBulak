import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

/* ── Batas karakter isi artikel di kartu landing page ── */
const CONTENT_LIMIT = 100;

/**
 * Deteksi apakah string adalah URL gambar (jpg, jpeg, png, gif, webp).
 * Digunakan untuk field deskripsi/konten yang bisa berupa teks atau link gambar.
 */
function isImageUrl(str) {
  if (!str || typeof str !== 'string') return false;
  return /^https?:\/\/.+\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(str.trim());
}

function truncate(text, limit) {
  if (!text || text.length <= limit) return text;
  return text.slice(0, limit).trimEnd() + '…';
}

function ArticleModal({ article, onClose }) {
  if (!article) return null;

  const contentIsImage = isImageUrl(article.content);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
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

        {contentIsImage ? (
          /* ── Mode Gambar: header info di atas, gambar di bawah ── */
          <div className="flex flex-col">
            <div className="p-5 pb-3 border-b border-warm-100">
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-1">
                <span>Oleh: <strong className="text-leaf-700">{article.author}</strong></span>
                <span>·</span>
                <span>{article.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 leading-snug">{article.title}</h3>
            </div>
            <img
              src={article.content}
              alt={article.title}
              className="w-full h-auto object-contain"
            />
          </div>
        ) : (
          /* ── Mode Teks: tampilan artikel normal ── */
          <>
            {/* Image header */}
            <div className="relative h-56 sm:h-72 bg-gradient-to-br from-leaf-100 to-leaf-200 flex items-center justify-center overflow-hidden shrink-0">
              {article.image ? (
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-leaf-700">
                  <svg className="w-12 h-12 opacity-65" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                  </svg>
                  <span className="text-[11px] font-medium tracking-wide uppercase opacity-75">Kabar Bulak</span>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3">
                <span>Oleh: <strong className="text-leaf-700">{article.author}</strong></span>
                <span>·</span>
                <span>{article.date}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-light whitespace-pre-line">
                {article.content}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


export default function Articles() {
  const { articles, loading } = useSiteData();
  const [selected, setSelected] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 3;
  const totalPages = articles ? Math.ceil(articles.length / ITEMS_PER_PAGE) : 0;
  const displayedArticles = articles ? articles.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE) : [];

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    setTimeout(() => {
      const section = document.getElementById('artikel');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  // Jika data kosong dan tidak sedang loading, jangan tampilkan section
  if (!loading && (!articles || articles.length === 0)) return null;

  return (
    <section id="artikel" className="py-16 md:py-24 bg-warm-100 border-b border-warm-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mb-12">
          <p className="text-xs text-leaf-600 font-medium uppercase tracking-widest mb-2">
            Kabar Desa &amp; Kegiatan KKN
          </p>
          <h2 className="text-2xl md:text-[1.7rem] font-semibold text-leaf-900">
            Artikel &amp; Berita Terkini
          </h2>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-lg border border-warm-200 overflow-hidden flex flex-col h-[380px]">
                  <div className="h-48 bg-warm-200" />
                  <div className="p-5 flex-1 space-y-3">
                    <div className="h-3 bg-warm-200 rounded w-1/3" />
                    <div className="h-5 bg-warm-200 rounded w-3/4" />
                    <div className="h-3 bg-warm-100 rounded w-full" />
                    <div className="h-3 bg-warm-100 rounded w-2/3" />
                  </div>
                </div>
              ))
            : displayedArticles.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-lg border border-warm-200 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer"
                  onClick={() => setSelected(article)}
                >
                  {/* Photo container */}
                  <div className="relative h-48 bg-gradient-to-br from-leaf-50 to-leaf-100 flex items-center justify-center overflow-hidden shrink-0">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-leaf-600 opacity-60">
                        <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                        </svg>
                        <span className="text-[10px] font-medium tracking-wider uppercase">Berita Kegiatan</span>
                      </div>
                    )}
                  </div>

                  {/* Text Container */}
                  <div className="p-5 flex flex-col flex-1">
                    {/* Date/Author */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>Oleh {article.author}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-gray-800 group-hover:text-leaf-700 transition-colors line-clamp-2 mb-2 leading-snug">
                      {article.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs text-gray-400 leading-relaxed font-light flex-1 mb-4">
                      {isImageUrl(article.content)
                        ? <span className="italic text-leaf-500">📷 Klik untuk lihat gambar</span>
                        : truncate(article.content, CONTENT_LIMIT)
                      }
                    </p>

                    {/* Action */}
                    <button
                      type="button"
                      className="text-xs font-semibold text-leaf-600 group-hover:text-leaf-700 transition-colors inline-flex items-center gap-1.5 self-start mt-auto"
                    >
                      Baca Selengkapnya
                      <span>➜</span>
                    </button>
                  </div>
                </article>
              ))}
        </div>

        {/* Pagination Controls */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              type="button"
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border border-warm-200 bg-white text-gray-600 transition-all ${
                currentPage === 1
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:bg-leaf-50 hover:text-leaf-700 hover:border-leaf-200 cursor-pointer active:scale-95'
              }`}
              aria-label="Halaman Sebelumnya"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <span className="text-xs sm:text-sm font-medium text-gray-600 bg-white border border-warm-200 px-4 py-2.5 rounded-lg shadow-xs select-none">
              Halaman <strong className="text-leaf-700 font-semibold">{currentPage}</strong> dari <strong className="text-gray-900 font-semibold">{totalPages}</strong>
            </span>

            <button
              type="button"
              onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border border-warm-200 bg-white text-gray-600 transition-all ${
                currentPage === totalPages
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:bg-leaf-50 hover:text-leaf-700 hover:border-leaf-200 cursor-pointer active:scale-95'
              }`}
              aria-label="Halaman Selanjutnya"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        )}

      </div>

      {/* Modal Detail Artikel */}
      <ArticleModal article={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
