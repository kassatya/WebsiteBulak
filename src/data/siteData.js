/**
 * Data konten website Padukuhan Bulak.
 *
 * Struktur ini dirancang agar mudah di-replace dengan fetch() dari API eksternal.
 * Cukup ganti isi variabel atau ubah menjadi async fetch tanpa mengubah komponen.
 *
 * Contoh migrasi ke API:
 *   const res = await fetch('/api/site-config');
 *   export const siteConfig = await res.json();
 */

export const siteConfig = {
  /* ─── Info Padukuhan ─── */
  padukuhan: {
    name: 'Bulak',
    desa: 'Tuksono',
    kecamatan: 'Sentolo',
    kabupaten: 'Kulon Progo',
    provinsi: 'Daerah Istimewa Yogyakarta',
  },

  /* ─── Hero Section ─── */
  hero: {
    title: 'Selamat Datang di Padukuhan Bulak',
    subtitle:
      'Portal informasi resmi Padukuhan Bulak, Desa Tuksono, Kecamatan Sentolo, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta. Temukan potensi desa, produk UMKM unggulan, dan informasi layanan masyarakat.',
    ctaText: 'Jelajahi Potensi',
    backgroundImage: null, // Ganti dengan path: '/images/hero.jpg'
  },

  /* ─── Statistik Demografi ─── */
  stats: [
    {
      id: 'kk',
      label: 'Jumlah KK',
      value: 245,
      description: 'Kepala Keluarga terdaftar',
      icon: 'home',
    },
    {
      id: 'male',
      label: 'Laki-laki',
      value: 520,
      description: 'Penduduk laki-laki',
      icon: 'male',
    },
    {
      id: 'female',
      label: 'Perempuan',
      value: 498,
      description: 'Penduduk perempuan',
      icon: 'female',
    },
  ],

  /* ─── Direktori UMKM ─── */
  umkm: [
    {
      id: 1,
      name: 'Keripik Tempe Bu Sari',
      description:
        'Keripik tempe renyah dengan bumbu rempah khas Jawa yang gurih dan nikmat. Tersedia berbagai varian rasa.',
      image: null, // Ganti: '/images/umkm/keripik-tempe.jpg'
      qris: true,
      whatsapp: '6281234567890',
      category: 'Makanan',
      gmaps: null, // Ganti: 'https://maps.app.goo.gl/...'
    },
    {
      id: 2,
      name: 'Batik Tulis Bulak',
      description:
        'Batik tulis tradisional dengan motif khas Kulon Progo, dibuat secara handmade oleh pengrajin lokal.',
      image: null,
      qris: true,
      whatsapp: '6281234567891',
      category: 'Kerajinan',
    },
    {
      id: 3,
      name: 'Madu Hutan Sentolo',
      description:
        'Madu murni dari lebah hutan lokal, kaya manfaat untuk kesehatan dan dikemas secara higienis.',
      image: null,
      qris: false,
      whatsapp: '6281234567892',
      category: 'Pertanian',
    },
    {
      id: 4,
      name: 'Anyaman Bambu Pak Joko',
      description:
        'Produk anyaman bambu berkualitas untuk kebutuhan rumah tangga dan dekorasi interior.',
      image: null,
      qris: true,
      whatsapp: '6281234567893',
      category: 'Kerajinan',
    },
    {
      id: 5,
      name: 'Kopi Robusta Bulak',
      description:
        'Kopi robusta pilihan dari kebun lokal, dipanggang sempurna untuk cita rasa premium.',
      image: null,
      qris: true,
      whatsapp: '6281234567894',
      category: 'Minuman',
    },
    {
      id: 6,
      name: 'Gula Kelapa Organik',
      description:
        'Gula kelapa organik tanpa bahan pengawet, cocok untuk gaya hidup sehat dan masakan tradisional.',
      image: null,
      qris: false,
      whatsapp: '6281234567895',
      category: 'Pertanian',
    },
  ],

  /* ─── Perangkat / Pimpinan ─── */
  leadership: [
    {
      name: 'Pak Dukuh Tyo', // Ganti dengan nama asli
      position: 'Kepala Padukuhan',
      phone: '+6287782534650',
    },
  ],

  /* ─── Kontak ─── */
  contact: {
    address:
      'Padukuhan Bulak, Desa Tuksono, Kec. Sentolo, Kab. Kulon Progo, Daerah Istimewa Yogyakarta, 55664',
  },

  /* ─── Peta ─── */
  map: {
    wilayah: {
      title: 'Peta Wilayah',
      description: 'Peta lokasi dan batas wilayah Padukuhan Bulak',
      embedUrl: null,
      image: '/peta-wilayah.png',
      gmapsUrl: 'https://maps.app.goo.gl/TgQBTweqJfiUSYr48',
    },
    administrasi: {
      title: 'Peta Persebaran Kelayakan Air Sumur',
      description: 'Peta persebaran kelayakan air sumur di Padukuhan Bulak',
      image: '/peta-air.jpeg',
    },
  },

  /* ─── Tentang Kami ─── */
  about: {
    title: 'Profil Padukuhan',
    subtitle: 'Sejarah, Visi & Misi Padukuhan Bulak',
    sejarah: 'Padukuhan Bulak merupakan salah satu wilayah yang masyarakatnya terus menjaga identitas budaya dan tradisi seperti Karawitan, Ketoprak, Jamasan, dan Baritan Suran. Wilayah ini memiliki potensi pertanian dan UMKM yang berkembang. Selain itu, Padukuhan Bulak memiliki paguyuban kelompok tani, kesenian, BKB dan BKL serta karang taruna yang berkomitmen untuk melestarikan nilai-nilai dan budaya lokal.',
    visi: 'Terwujudnya Padukuhan Bulak yang mandiri, sejahtera, dan berbudaya melalui optimalisasi potensi lokal dan partisipasi aktif masyarakat.',
    misi: [
      'Pemerintahan Bersih : Menyelenggarakan tata kelola pemerintahan yang bersih, transparan, dan akuntabel guna melayani warga secara maksimal.',
      'Pengembangan SDM : Meningkatkan kualitas sumber daya manusia (SDM) melalui pendidikan, keterampilan, dan peningkatan kesehatan masyarakat.',
      'Optimalisasi Potensi Lokal : Mendorong pertumbuhan ekonomi warga dengan memaksimalkan potensi lokal, seperti kerajinan, UMKM, dan sektor peternakan.',
      'Kelestarian Budaya dan Lingkungan : Melestarikan nilai-nilai budaya luhur serta menjaga kelestarian lingkungan hidup.',
    ],
    image: null, // Ganti dengan gambar profil padukuhan
  },

  /* ─── Artikel Kegiatan ─── */
  articles: [
    {
      id: 1,
      title: 'Kerja Bakti Gotong Royong Warga Bulak',
      content: 'Warga Padukuhan Bulak mengadakan kegiatan gotong royong membersihkan saluran irigasi pertanian dan merapikan jalan utama masuk dusun. Kegiatan ini merupakan agenda bulanan warga demi menjaga lingkungan tetap bersih, sehat, serta memperlancar aliran air untuk lahan persawahan setempat.',
      date: '12 Juli 2026',
      author: 'Pemerintah Kalurahan',
      image: null,
    },
    {
      id: 2,
      title: 'Sosialisasi Pemasaran Produk UMKM oleh Tim KKN',
      content: 'Mahasiswa KKN menyelenggarakan sosialisasi digital marketing untuk para pelaku usaha rumahan (UMKM) di Padukuhan Bulak. Pelatihan mencakup tips pendaftaran e-commerce, pembuatan akun media sosial bisnis, hingga kemudahan sistem pembayaran non-tunai berbasis QRIS.',
      date: '10 Juli 2026',
      author: 'Tim KKN UPNVYK',
      image: null,
    },
  ],

  /* ─── Edukasi & Kesenian Budaya ─── */
  budaya: [
    {
      id: 1,
      nama: 'Karawitan',
      deskripsi:
        'Seni musik tradisional Jawa menggunakan gamelan yang terus dilestarikan oleh warga Padukuhan Bulak lintas generasi.',
      kategori: 'Kesenian',
      image: null,
    },
    {
      id: 2,
      nama: 'Ketoprak',
      deskripsi:
        'Seni pertunjukan teater rakyat Jawa yang memadukan drama, tari, dan musik gamelan dengan lakon cerita rakyat.',
      kategori: 'Kesenian',
      image: null,
    },
    {
      id: 3,
      nama: 'Jamasan',
      deskripsi:
        'Tradisi ritual pembersihan benda-benda pusaka sebagai wujud syukur dan penghormatan kepada leluhur yang dijaga secara turun-temurun.',
      kategori: 'Budaya',
      image: null,
    },
    {
      id: 4,
      nama: 'Baritan Suran',
      deskripsi:
        'Upacara tradisional menyambut bulan Sura (Muharam) sebagai ungkapan rasa syukur dan doa keselamatan warga padukuhan.',
      kategori: 'Budaya',
      image: null,
    },
    {
      id: 5,
      nama: 'Kelompok Belajar Warga',
      deskripsi:
        'Program edukasi non-formal untuk meningkatkan keterampilan warga, mencakup literasi, numerasi, dan kecakapan hidup.',
      kategori: 'Edukasi',
      image: null,
    },
    {
      id: 6,
      nama: 'BKB & BKL',
      deskripsi:
        'Bina Keluarga Balita dan Bina Keluarga Lansia — program pemberdayaan keluarga untuk tumbuh kembang anak dan kesejahteraan lansia.',
      kategori: 'Edukasi',
      image: null,
    },
  ],

  /* ─── Nomor Darurat & Kontak Penting ─── */
  emergencyContacts: [
    {
      id: 1,
      name: 'Polsek Sentolo',
      number: '02746471110',
      description: 'Layanan Keamanan & Ketertiban Umum Sentolo',
      category: 'Darurat',
    },
    {
      id: 2,
      name: 'Puskesmas Sentolo I',
      number: '02746471108',
      description: 'Layanan Medis & Kesehatan Masyarakat Terdekat',
      category: 'Kesehatan',
    },
    {
      id: 3,
      name: 'Pemadam Kebakaran Kulon Progo',
      number: '0274773333',
      description: 'Layanan Kebakaran & Penyelamatan Darurat',
      category: 'Darurat',
    },
    {
      id: 4,
      name: 'Pak Dukuh Tyo (Dukuh Bulak)',
      number: '6287782534650',
      description: 'Kepala Padukuhan Bulak (WhatsApp Aktif)',
      category: 'Layanan Warga',
    },
  ],
};
