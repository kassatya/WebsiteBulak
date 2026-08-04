import { createContext, useContext, useState, useEffect } from 'react';
import { siteConfig } from '../data/siteData';
import { API_CONFIG } from '../data/apiConfig';

const SiteDataContext = createContext(null);

/* ═══════════════════════════════════════════════════════════
   Google Sheets Response Parser
   ═══════════════════════════════════════════════════════════
   Google Sheets gviz/tq mengembalikan format JSONP:
   google.visualization.Query.setResponse({...});

   Parser ini menangani kasus-kasus khusus:
   1. parsedNumHeaders=0 → baris pertama = header, bukan data
   2. Kolom bertipe number (misal WhatsApp) → pakai formatted value
   3. Cell null → default ke empty string
   ═══════════════════════════════════════════════════════════ */
function parseGoogleSheetsResponse(text) {
  // Extract JSON dari wrapper JSONP
  const match = text.match(
    /google\.visualization\.Query\.setResponse\(({.*})\)/s
  );
  if (!match) {
    throw new Error('Format response Google Sheets tidak valid');
  }

  const json = JSON.parse(match[1]);
  const table = json.table;

  // ── Tentukan nama kolom (header) ──
  // Cek apakah Google Sheets mendeteksi header otomatis
  const hasAutoHeaders = table.cols.some((col) => col.label && col.label.trim() !== '');

  let cols;
  let dataRows;

  if (hasAutoHeaders) {
    // Google mendeteksi header → ambil dari cols.label
    cols = table.cols.map((col) => col.label || '');
    dataRows = table.rows;
  } else {
    // parsedNumHeaders=0 → baris pertama adalah header
    // Ambil nama kolom dari row pertama
    cols = table.rows[0].c.map((cell) =>
      cell ? String(cell.v || '') : ''
    );
    dataRows = table.rows.slice(1); // Skip baris header
  }

  // ── Konversi setiap baris menjadi object { NamaKolom: nilai } ──
  return dataRows
    .map((row) => {
      const obj = {};
      row.c.forEach((cell, i) => {
        if (!cols[i]) return;

        if (!cell || cell.v == null) {
          obj[cols[i]] = '';
          return;
        }

        // Gunakan formatted value (f) jika ada, agar angka seperti
        // nomor WhatsApp (6.285E12) tetap tampil benar ("6285158424337")
        if (cell.f != null) {
          obj[cols[i]] = String(cell.f);
        } else {
          obj[cols[i]] = cell.v;
        }
      });
      return obj;
    })
    .filter((row) => {
      // Filter baris kosong (semua value empty string)
      return Object.values(row).some((v) => v !== '');
    });
}

/* ═══════════════════════════════════════════════════════════
   localStorage Cache — Mengurangi fetch & mempercepat load
   ═══════════════════════════════════════════════════════════ */
const CACHE_PREFIX = 'padukuhan_data_';
const CACHE_DURATION = 5 * 60 * 1000; // 5 menit

function getCached(key) {
  // Jangan gunakan cache di environment development (localhost) agar perubahan langsung terlihat
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    return null;
  }

  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;

    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_DURATION) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null; // Cache expired
    }
    return data;
  } catch {
    return null;
  }
}

function setCache(key, data) {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ data, ts: Date.now() })
    );
  } catch {
    // localStorage penuh atau tidak tersedia — abaikan
  }
}

/**
 * Mengubah URL Google Drive sharing menjadi URL gambar langsung.
 *
 * Input:  https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * Output: https://lh3.googleusercontent.com/d/FILE_ID
 *
 * Jika bukan URL Google Drive, dikembalikan apa adanya.
 */
function toDirectImageUrl(url) {
  if (!url || typeof url !== 'string') return null;

  // Pattern: drive.google.com/file/d/{FILE_ID}/...
  const driveMatch = url.match(
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/
  );
  if (driveMatch) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }

  // Pattern: drive.google.com/open?id={FILE_ID}
  const openMatch = url.match(
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/
  );
  if (openMatch) {
    return `https://lh3.googleusercontent.com/d/${openMatch[1]}`;
  }

  return url;
}

/* ── Helper: Ambil value dari row secara case-insensitive & trim whitespace ── */
function getVal(row, ...keys) {
  if (!row) return undefined;
  for (const k of keys) {
    const targetClean = k.toLowerCase().trim();
    if (row[k] !== undefined) return row[k];
    
    const foundKey = Object.keys(row).find(
      (rowKey) => rowKey.toLowerCase().trim() === targetClean
    );
    if (foundKey !== undefined) {
      return row[foundKey];
    }
  }
  return undefined;
}

/* ── Helper: Format nomor WhatsApp agar valid untuk wa.me ── */
function formatWhatsAppNumber(number) {
  if (number === null || number === undefined) return '';
  const clean = String(number).replace(/[^0-9]/g, '');
  if (!clean) return '';
  
  if (clean.startsWith('0')) {
    return '62' + clean.slice(1);
  }
  if (clean.startsWith('62')) {
    return clean;
  }
  if (clean.startsWith('8') && clean.length >= 9 && clean.length <= 13) {
    return '62' + clean;
  }
  return clean;
}

/* ── Mapper: row → format UMKM app ── */
function mapUmkmRow(row, index) {
  const rawImage = getVal(row, 'Foto', 'foto') || null;

  return {
    id: index + 1,
    name: getVal(row, 'Nama', 'nama') || '',
    description: getVal(row, 'Deskripsi', 'deskripsi') || '',
    category: getVal(row, 'Kategori', 'kategori') || 'Lainnya',
    image: toDirectImageUrl(rawImage),
    whatsapp: formatWhatsAppNumber(getVal(row, 'WhatsApp', 'whatsapp')),
    gmaps: getVal(row, 'Gmaps', 'gmaps') || null,
  };
}

/* ── Mapper: row → format statistik app ── */
function mapStatsRow(row) {
  const idVal = getVal(row, 'ID', 'id') || getVal(row, 'Label', 'label') || '';
  return {
    id: String(idVal).toLowerCase(),
    label: getVal(row, 'Label', 'label') || '',
    value: parseInt(getVal(row, 'Nilai', 'nilai') || 0, 10),
    description: getVal(row, 'Deskripsi', 'deskripsi') || '',
    icon: getVal(row, 'Icon', 'icon') || 'home',
  };
}

/* ── Mapper: row → format artikel app ── */
function mapArtikelRow(row, index) {
  const rawImage = getVal(row, 'Foto', 'foto') || null;
  return {
    id: index + 1,
    title: getVal(row, 'Judul', 'judul') || '',
    content: getVal(row, 'Isi', 'isi') || '',
    date: getVal(row, 'Tanggal', 'tanggal') || '',
    image: toDirectImageUrl(rawImage),
    author: getVal(row, 'Penulis', 'penulis') || 'Admin',
  };
}

/* ── Mapper: row → format kontak darurat app ── */
function mapKontakRow(row, index) {
  return {
    id: index + 1,
    name: getVal(row, 'Nama', 'nama') || '',
    number: String(getVal(row, 'Nomor', 'nomor') || ''),
    description: getVal(row, 'Keterangan', 'keterangan') || '',
    category: getVal(row, 'Kategori', 'kategori') || 'Lainnya',
  };
}

/* ── Mapper: row → format edukasi & kesenian budaya app ── */
function mapBudayaRow(row, index) {
  const rawImage = getVal(row, 'Foto', 'foto') || null;
  return {
    id: index + 1,
    nama: getVal(row, 'Nama', 'nama') || '',
    deskripsi: getVal(row, 'Deskripsi', 'deskripsi') || '',
    kategori: getVal(row, 'Kategori', 'kategori') || 'Kesenian',
    image: toDirectImageUrl(rawImage),
  };
}

/* ── Mapper: row → format fasilitas umum app ── */
function mapFasilitasRow(row, index) {
  const rawImage = getVal(row, 'Foto', 'foto') || null;
  return {
    id: index + 1,
    nama: getVal(row, 'Nama', 'nama') || '',
    deskripsi: getVal(row, 'Deskripsi', 'deskripsi') || '',
    kategori: getVal(row, 'Kategori', 'kategori') || 'Umum',
    image: toDirectImageUrl(rawImage),
  };
}

/**
 * Fetch data dari Google Sheets langsung.
 * Cek cache dulu → kalau ada & belum expired, pakai cache.
 * Kalau tidak ada / expired → fetch dari Google Sheets → simpan cache.
 */
async function fetchGoogleSheet(url, cacheKey) {
  // 1. Cek cache
  const cached = getCached(cacheKey);
  if (cached) return cached;

  // 2. Fetch dari Google Sheets
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Google Sheets: HTTP ${res.status}`);

  const text = await res.text();
  const rows = parseGoogleSheetsResponse(text);

  // 3. Simpan ke cache
  setCache(cacheKey, rows);

  return rows;
}

/**
 * SiteDataProvider — React Context yang:
 * 1. Mulai dengan data statis dari siteData.js (instant, tanpa loading)
 * 2. Jika API URL dikonfigurasi di apiConfig.js → fetch & replace data
 * 3. Jika fetch gagal → tetap tampilkan data statis (fallback)
 */
export function SiteDataProvider({ children }) {
  const [data, setData] = useState(siteConfig);
  const [loading, setLoading] = useState(() =>
    Boolean(API_CONFIG.umkm || API_CONFIG.stats || API_CONFIG.artikel || API_CONFIG.kontak || API_CONFIG.budaya || API_CONFIG.fasilitasUmum)
  );
  const [error, setError] = useState(null);

  useEffect(() => {
    // Tidak ada API URL? Langsung pakai data statis.
    if (!API_CONFIG.umkm && !API_CONFIG.stats && !API_CONFIG.artikel && !API_CONFIG.kontak && !API_CONFIG.budaya && !API_CONFIG.fasilitasUmum) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchAll() {
      try {
        const updates = {};

        // Fetch UMKM dari Google Sheets
        if (API_CONFIG.umkm) {
          const rows = await fetchGoogleSheet(API_CONFIG.umkm, 'umkm');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.umkm = rows.map(mapUmkmRow);
          }
        }

        // Fetch Statistik dari Google Sheets
        if (API_CONFIG.stats) {
          const rows = await fetchGoogleSheet(API_CONFIG.stats, 'stats');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.stats = rows.map(mapStatsRow);
          }
        }

        // Fetch Artikel dari Google Sheets
        if (API_CONFIG.artikel) {
          const rows = await fetchGoogleSheet(API_CONFIG.artikel, 'articles');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.articles = rows.map(mapArtikelRow);
          }
        }

        // Fetch Kontak Darurat dari Google Sheets
        if (API_CONFIG.kontak) {
          const rows = await fetchGoogleSheet(API_CONFIG.kontak, 'emergencyContacts');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.emergencyContacts = rows.map(mapKontakRow);
          }
        }

        // Fetch Edukasi & Kesenian Budaya dari Google Sheets
        if (API_CONFIG.budaya) {
          const rows = await fetchGoogleSheet(API_CONFIG.budaya, 'budaya');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.budaya = rows.map(mapBudayaRow);
          }
        }

        // Fetch Fasilitas Umum dari Google Sheets
        if (API_CONFIG.fasilitasUmum) {
          const rows = await fetchGoogleSheet(API_CONFIG.fasilitasUmum, 'fasilitasUmum');
          if (Array.isArray(rows) && rows.length > 0) {
            updates.fasilitasUmum = rows.map(mapFasilitasRow);
          }
        }

        if (!cancelled) {
          setData((prev) => ({ ...prev, ...updates }));
        }
      } catch (err) {
        console.error('⚠️ Gagal memuat data dari Google Sheets:', err);
        if (!cancelled) setError(err.message);
        // Data statis dari siteData.js tetap tampil sebagai fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchAll();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ ...data, loading, error }}>
      {children}
    </SiteDataContext.Provider>
  );
}

/**
 * Hook untuk mengakses data site dari context.
 * Gunakan di semua komponen yang butuh data:
 *
 *   const { umkm, stats, loading } = useSiteData();
 */
export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData() harus digunakan di dalam <SiteDataProvider>');
  }
  return ctx;
}
