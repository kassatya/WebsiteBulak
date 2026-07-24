import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

/* ── Image Overlay / Lightbox ─────────────────────────────────────────────── */
function MapOverlay({ src, alt, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(4px)' }}
    >
      {/* Modal container – klik di dalam tidak menutup overlay */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'overlayFadeIn 0.22s ease' }}
      >
        {/* Tombol tutup */}
        <button
          onClick={onClose}
          aria-label="Tutup peta"
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-contain bg-white"
          style={{ maxHeight: '90vh' }}
        />
      </div>
    </div>
  );
}

/* ── Reusable map card — supports embed iframe, static image, or placeholder ── */
function MapCard({ data }) {
  const [overlayOpen, setOverlayOpen] = useState(false);

  const hasEmbed = Boolean(data.embedUrl);
  const hasImage = Boolean(data.image);

  // Tombol zoom hanya muncul jika ada gambar statis, tidak ada embed, DAN tidak ada gmapsUrl
  const showZoomButton = hasImage && !hasEmbed && !data.gmapsUrl;

  const mapElement = (
    <div className="rounded-xl overflow-hidden border border-leaf-200 bg-white">
      {hasEmbed ? (
        <iframe
          src={data.embedUrl}
          className="w-full h-[320px] md:h-[400px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={data.title}
        />
      ) : hasImage ? (
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-[320px] md:h-[400px] object-cover hover:scale-[1.02] transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-[320px] md:h-[400px] bg-leaf-50 flex flex-col items-center justify-center text-center px-6">
          <svg
            className="w-10 h-10 text-leaf-300 mb-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
            />
          </svg>
          <p className="text-sm text-leaf-500 font-medium">Belum tersedia</p>
          <p className="text-xs text-leaf-400 mt-1">
            Tambahkan gambar atau embed URL di siteData.js
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3">{data.title}</h3>

      {/* Jika ada gmapsUrl dan tidak embed, klik gambar buka Google Maps */}
      {data.gmapsUrl && !hasEmbed && !showZoomButton ? (
        <a
          href={data.gmapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block cursor-pointer"
        >
          {mapElement}
        </a>
      ) : showZoomButton ? (
        /* Klik gambar membuka overlay */
        <button
          onClick={() => setOverlayOpen(true)}
          className="block w-full cursor-zoom-in text-left"
          aria-label={`Perbesar peta ${data.title}`}
        >
          {mapElement}
        </button>
      ) : (
        mapElement
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 mt-2.5">
        <p className="text-xs text-gray-400">{data.description}</p>

        {/* Tombol aksi: "Buka di Google Maps" jika ada gmapsUrl, atau "Perbesar Peta" jika hanya gambar statis */}
        {data.gmapsUrl ? (
          <a
            href={data.gmapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-leaf-600 hover:text-leaf-700 transition-colors shrink-0 flex items-center gap-1"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            Buka di Google Maps
          </a>
        ) : showZoomButton ? (
          <button
            onClick={() => setOverlayOpen(true)}
            className="text-xs font-semibold text-leaf-600 hover:text-leaf-700 transition-colors shrink-0 flex items-center gap-1"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
              />
            </svg>
            Perbesar Peta
          </button>
        ) : null}
      </div>

      {/* Overlay lightbox */}
      {overlayOpen && (
        <MapOverlay
          src={data.image}
          alt={data.title}
          onClose={() => setOverlayOpen(false)}
        />
      )}
    </div>
  );
}

export default function MapSection() {
  const { map } = useSiteData();

  return (
    <section id="peta" className="py-16 md:py-24 bg-warm-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-xl mb-12">
          <p className="text-sm text-leaf-600 font-medium mb-1.5">
            Lokasi &amp; Wilayah
          </p>
          <h2 className="text-2xl md:text-[1.7rem] font-semibold text-leaf-900">
            Peta Padukuhan Bulak
          </h2>
        </div>

        {/* Two-column map grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <MapCard data={map.wilayah} />
          <MapCard data={map.administrasi} />
        </div>
      </div>
    </section>
  );
}
