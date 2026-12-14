import berlyanaPortrait from '../assets/berlyana-portrait.jpg';
import maumakanThumb from '../assets/project-maumakan.jpg';
import scrapifyThumb from '../assets/project-scrapify.jpg';

/**
 * ============================================================================
 * DATA PORTOFOLIO — BERLYANA AVRILIYANTI
 * ============================================================================
 * Pusat konfigurasi profil, atribut keahlian, daftar skill, proyek, dan kontak.
 */

export const PROFILE_DATA = {
  name: 'Berlyana Avriliyanti',
  shortName: 'Berlyana',
  handle: '@Berlyana49',
  role: 'Software Engineering Student (RPL) | Web & Mobile Developer',
  portraitImage: berlyanaPortrait,
  portraitAlt: 'Foto profil Berlyana Avriliyanti',
  heroEyebrow: 'WEB & MOBILE DEVELOPER • RPL',
  heroTagline:
    'Siswi RPL SMK Negeri 6 Kota Tangerang Selatan & sedang menjalani magang di PT Radar Teknologi — membangun sistem informasi web, antarmuka bersih, dan aplikasi mobile.',
  bio: 'Halo! Saya Berlyana Avriliyanti, siswi jurusan Rekayasa Perangkat Lunak (RPL) di SMK Negeri 6 Kota Tangerang Selatan yang memiliki ketertarikan besar pada pengembangan aplikasi web dan mobile. Saat ini, saya sedang menjalani magang di PT Radar Teknologi untuk mengasah kemampuan membangun sistem informasi, menyesuaikan fitur, serta menguji stabilitas aplikasi secara langsung di industri.',
  quickInfo: [
    {
      id: 'education',
      label: 'PENDIDIKAN',
      value: 'SMK Negeri 6 Kota Tangerang Selatan (RPL)',
      badge: 'SEKOLAH',
    },
    {
      id: 'internship',
      label: 'MAGANG SAAT INI',
      value: 'PT Radar Teknologi',
      badge: 'INDUSTRI',
    },
  ],
  attributes: [
    { id: 'coding', label: 'Coding', percent: 90, tag: 'Mahir', symbol: '</>' },
    { id: 'problem-solving', label: 'Problem Solving', percent: 88, tag: 'Teruji', symbol: '◆' },
    { id: 'ui-ux', label: 'UI/UX', percent: 92, tag: 'Kreatif', symbol: '✦' },
    { id: 'creativity', label: 'Creativity', percent: 94, tag: 'Inovatif', symbol: '★' },
    { id: 'time-management', label: 'Time Management', percent: 89, tag: 'Disiplin', symbol: '⏱' },
  ],
};

export const JOURNEY_TIMELINE = [
  {
    id: 'radar-intern',
    period: '2026 — SEKARANG',
    role: 'Magang Rekayasa Perangkat Lunak',
    organization: 'PT Radar Teknologi',
    active: true,
    summary:
      'Mengasah pengalaman langsung di lingkungan industri dengan membangun sistem informasi, menyesuaikan fitur aplikasi, dan menguji stabilitas sistem.',
    highlights: [
      'Membangun dan menyempurnakan modul sistem informasi berbasis web.',
      'Menyesuaikan fitur aplikasi sesuai kebutuhan pengguna dan operasional tim.',
      'Menguji stabilitas aplikasi serta mendokumentasikan temuan perbaikan secara rapi.',
    ],
    tags: ['Sistem Informasi', 'Penyesuaian Fitur', 'Uji Stabilitas'],
  },
  {
    id: 'smkn6-rpl',
    period: '2024 — SEKARANG',
    role: 'Siswi Rekayasa Perangkat Lunak (RPL)',
    organization: 'SMK Negeri 6 Kota Tangerang Selatan',
    active: false,
    summary:
      'Mempelajari dasar hingga implementasi pengembangan web, aplikasi mobile, perancangan antarmuka, pengelolaan basis data, serta dokumentasi perangkat lunak.',
    highlights: [
      'Merancang desain antarmuka di Figma dan aset visual menggunakan Canva.',
      'Mengembangkan aplikasi web dengan HTML, CSS, JavaScript, PHP, Laravel, serta aplikasi mobile dengan React Native.',
      'Menyusun dokumentasi proyek dan laporan teknis menggunakan MS Word.',
    ],
    tags: ['Web Development', 'Mobile Development', 'UI/UX & Docs'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    code: '01',
    title: 'Frontend & Mobile',
    items: [
      { id: 'html', name: 'HTML', icon: 'html', levelText: 'Mahir' },
      { id: 'css', name: 'CSS', icon: 'css', levelText: 'Mahir' },
      { id: 'javascript', name: 'JavaScript', icon: 'javascript', levelText: 'Menengah-Atas' },
      { id: 'react-native', name: 'React Native', icon: 'react-native', levelText: 'Menengah-Atas' },
    ],
  },
  {
    id: 'backend',
    code: '02',
    title: 'Backend & Database',
    items: [
      { id: 'laravel', name: 'Laravel', icon: 'laravel', levelText: 'Mahir' },
      { id: 'php-backend', name: 'PHP & Backend Logic', icon: 'backend', levelText: 'Menengah-Atas' },
      { id: 'mysql', name: 'MySQL', icon: 'database', levelText: 'Menengah-Atas' },
    ],
  },
  {
    id: 'tools',
    code: '03',
    title: 'Design, Docs & Workflow',
    items: [
      { id: 'figma', name: 'Figma', icon: 'figma', levelText: 'Mahir' },
      { id: 'canva', name: 'Canva', icon: 'canva', levelText: 'Mahir' },
      { id: 'ms-word', name: 'MS Word', icon: 'word', levelText: 'Mahir' },
      { id: 'git-github', name: 'Git & GitHub', icon: 'git', levelText: 'Menengah' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'maumakan',
    code: 'PRJ-01',
    category: 'Web',
    year: '2025',
    title: 'MauMakan',
    shortDesc:
      'Website yang menampilkan dashboard makanan dan minuman di mana pengguna bisa memesannya, dibangun menggunakan Laravel, MySQL, dan PHP.',
    image: maumakanThumb,
    imageAlt: 'Tampilan dashboard pemesanan makanan dan minuman MauMakan',
    thumbnailScene: null,
    techStack: ['Laravel', 'MySQL', 'PHP', 'HTML', 'CSS'],
    theProblem:
      'Proses pemesanan makanan dan minuman di tempat makan sering membutuhkan pencatatan manual sehingga rentan terjadi salah nomor meja atau antrean pesanan yang lambat.',
    keyFeatures: [
      'Filter kategori menu interaktif (Semua Menu, Makanan, Minuman, Cemilan).',
      'Formulir informasi pemesan (Nama Lengkap & Nomor Meja) dengan ringkasan total pesanan otomatis.',
      'Dashboard Admin untuk memantau pesanan masuk dan mengelola daftar menu.',
    ],
    howWeSolveIt:
      'Membangun aplikasi web terpadu dengan Laravel, PHP, dan basis data MySQL agar alur pemesanan pelanggan langsung tersimpan rapi dan dapat dipantau seketika dari Dashboard Admin.',
    repoUrl: 'https://github.com/Berlyana49/maumakan',
  },
  {
    id: 'scrapify',
    code: 'PRJ-02',
    category: 'Mobile',
    year: '2025',
    title: 'Scrapify',
    shortDesc:
      'Proyek aplikasi mobile dengan mekanisme seperti Pinterest yang menyediakan berbagai gambar untuk referensi, dibangun menggunakan React Native.',
    image: scrapifyThumb,
    imageAlt: 'Tampilan galeri inspirasi gambar aplikasi Scrapify',
    thumbnailScene: null,
    techStack: ['React Native', 'JavaScript', 'Mobile UI'],
    theProblem:
      'Pengguna yang mencari ide visual, inspirasi estetika, atau referensi desain membutuhkan aplikasi mobile yang cepat untuk menelusuri gambar berdasarkan topik favorit.',
    keyFeatures: [
      'Feed galeri inspirasi visual bergaya grid seperti Pinterest lengkap dengan tombol simpan/favorit.',
      'Bilah pencarian dan chip kategori topik (estetis, wallpaper, ide jurnal, dekorasi, dan lainnya).',
      'Navigasi tab mobile yang sederhana antara halaman Rumah dan Profil pengguna.',
    ],
    howWeSolveIt:
      'Mengembangkan antarmuka mobile responsif menggunakan React Native dan JavaScript agar penjelajahan gambar, pemfilteran kategori, serta penyimpanan referensi terasa ringan dan nyaman.',
    repoUrl: 'https://github.com/Berlyana49/SCRAPIFY',
  },
  {
    id: 'carrental',
    code: 'PRJ-03',
    category: 'Web',
    year: '2025',
    title: 'CarRental',
    shortDesc:
      'Aplikasi/sistem penyewaan mobil yang dibangun menggunakan Laravel, MySQL, dan PHP untuk mengelola armada kendaraan serta transaksi sewa.',
    image: null,
    imageAlt: 'Pratinjau antarmuka sistem penyewaan mobil CarRental',
    thumbnailScene: 'car-rental',
    techStack: ['Laravel', 'MySQL', 'PHP', 'Backend'],
    theProblem:
      'Pengelolaan penyewaan mobil secara manual menyulitkan pengecekan unit yang tersedia, perhitungan durasi sewa, serta rekapitulasi riwayat transaksi pelanggan.',
    keyFeatures: [
      'Katalog kendaraan beserta detail status ketersediaan dan tarif sewa harian.',
      'Pencatatan data penyewa, jadwal sewa/pengembalian, dan kalkulasi biaya otomatis.',
      'Panel manajemen backend berbasis Laravel & MySQL untuk pengelolaan armada.',
    ],
    howWeSolveIt:
      'Merancang struktur relasi database MySQL antara data mobil, penyewa, dan transaksi sewa, lalu mengimplementasikannya dengan framework Laravel dan PHP agar data selalu konsisten.',
    repoUrl: 'https://github.com/Berlyana49/RentalMobil',
  },
];

export const CONTACT_DATA = {
  whatsappNumber: '6289525514448',
  whatsappDisplay: '089525514448',
  whatsappUrl: 'https://wa.me/6289525514448',
  whatsappPrefill:
    'Halo Berlyana! Saya mengunjungi website portofolio kamu dan ingin berdiskusi lebih lanjut.',
  email: 'berlyanaavriliyanti@gmail.com',
  githubUsername: 'Berlyana49',
  githubUrl: 'https://github.com/Berlyana49',
};
