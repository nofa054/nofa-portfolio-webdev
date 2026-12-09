export interface Project {
  id: string;
  title: string;
  category: "Web & Database" | "Web Application" | "Sistem Informasi";
  description: string;
  role: string;
  imageUrl: string;
  images?: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  type: "Freelance" | "Magang Instansi" | "Pendidikan Tinggi";
  description: string[];
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  imageUrl: string;
}

export const portfolioData = {
  profile: {
    name: "Nofa Amandasari",
    role: "Frontend & Fullstack Web Developer",
    tagline:
      "Berfokus membangun antarmuka web yang responsif dan sistem backend berbasis database relasional menggunakan Next.js, React, Laravel, dan MySQL. Terbiasa mengelola struktur kode yang rapi serta mengintegrasikan pemrosesan data Python ke dalam aplikasi web.",
    heroChips: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Next.js",
      "PHP & Laravel",
      "MySQL & Oracle SQL",
      "Python",
      "WordPress",
      "Git & GitHub",
    ],
    location: "Semarang, Jawa Tengah",
    university: "S1 Informatika — Universitas Muhammadiyah Semarang",
    graduationYear: "2026",
    gpa: "3.63 / 4.00",
    thesisTitle:
      "Prediksi Kualitas Jaringan Wi-Fi Kos Griya Khaisanu Menggunakan Metode Long Short-Term Memory Berdasarkan Parameter Quality of Service",
    thesisRepo: "https://github.com/nofa054/project-qos",
    photoUrl: "/profile.jpg",
    email: "nofaamanda749@gmail.com",
    whatsapp: "https://wa.me/6281234567890",
    github: "https://github.com/nofa054",
    githubUsername: "nofa054",
    linkedin: "https://www.linkedin.com/in/nofa-amandasari-47643a312",
    cvUrl: "/cv-nofa-amandasari.pdf",
  },

  stats: [
    { label: "IPK Akademik", value: "3.63", sub: "Skala 4.00 • UNIMUS" },
    { label: "Proyek Web", value: "3+", sub: "Laravel, PHP & Database" },
    { label: "Sertifikat", value: "6+", sub: "Komdigi, Oracle Academy & MySkill" },
  ],

  valuePillars: [
    {
      title: "Pengembangan Web & Database Terstruktur",
      desc: "Merancang tabel relasional, menulis query SQL yang efisien, dan membangun fitur aplikasi web sesuai kebutuhan pengguna.",
    },
    {
      title: "Antarmuka Web Responsif & Fungsional",
      desc: "Membangun tampilan aplikasi web yang rapi dan mudah digunakan menggunakan HTML, CSS, JavaScript, Laravel Blade, serta React/Next.js.",
    },
    {
      title: "Dokumentasi Rapi & Mudah Beradaptasi",
      desc: "Terbiasa menyusun dokumentasi sistem dengan tertib, teliti terhadap kode program, dan komunikatif dalam kerja tim.",
    },
  ],

  skills: [
    {
      category: "Frontend Development",
      description:
        "Membangun antarmuka web yang responsif, rapi, dan nyaman digunakan.",
      items: [
        { name: "HTML, CSS & Desain Responsif", level: 92 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "React & Next.js", level: 85 },
        { name: "WordPress & Elementor", level: 88 },
      ],
    },
    {
      category: "Backend & Database",
      description:
        "Mengelola alur data aplikasi, logika server, dan struktur basis data relasional.",
      items: [
        { name: "PHP & Laravel Framework", level: 90 },
        { name: "MySQL & Basis Data Relasional", level: 90 },
        { name: "Oracle SQL & Pengolahan Query", level: 86 },
        { name: "Integrasi REST API", level: 84 },
      ],
    },
    {
      category: "Pemrosesan Data & Alur Kerja",
      description:
        "Mendukung pengolahan data teknis, pengujian fitur, serta kolaborasi tim.",
      items: [
        { name: "Python & Pemodelan Data (LSTM)", level: 85 },
        { name: "Git & GitHub Workflow", level: 88 },
        { name: "Pengujian Fungsional & Debugging", level: 86 },
        { name: "Dokumentasi Sistem & Kerja Tim", level: 90 },
      ],
    },
  ],

  projects: [
    {
      id: "simabar",
      title:
        "RuangKu (SIMABAR) — Sistem Informasi Manajemen Aset & Inventaris",
      category: "Sistem Informasi",
      role: "Web Developer Intern — Backend & Database (Dinkominfotik Brebes)",
      imageUrl: "/projects/simabar-1.jpg",
      images: ["/projects/simabar-1.jpg", "/projects/simabar-2.png"],
      description:
        "Dikembangkan saat magang di Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes untuk menggantikan pencatatan inventaris yang sebelumnya masih tersebar. Melalui perancangan database relasional MySQL serta pengembangan fitur backend dengan PHP dan Laravel, sistem ini memusatkan pengelolaan 800+ data aset instansi (Data KIB B) lengkap dengan fitur pencarian cepat, pemfilteran kondisi barang, serta ekspor laporan.",
      tech: [
        "Laravel",
        "PHP",
        "MySQL",
        "JavaScript",
        "HTML & CSS",
      ],
      repoUrl: "https://github.com/rinarin-o-o/Simabar",
    },
    {
      id: "project-qos",
      title:
        "Dashboard Monitoring & Prediksi Kualitas Jaringan Wi-Fi (LSTM)",
      category: "Web Application",
      role: "Fullstack Web Developer & Peneliti (Tugas Akhir)",
      imageUrl: "/projects/project-qos.jpg",
      description:
        "Penelitian tugas akhir untuk memantau kondisi jaringan Wi-Fi secara berkala sekaligus memprediksi kualitas koneksi ke depan berdasarkan parameter Quality of Service (Throughput, Delay, Jitter, dan Packet Loss). Saya membangun dashboard berbasis Laravel dan MySQL yang terhubung dengan model Long Short-Term Memory (LSTM) menggunakan Python untuk menampilkan grafik real-time, klasifikasi kualitas jaringan, dan riwayat pengukuran secara otomatis.",
      tech: [
        "Laravel (Blade)",
        "PHP",
        "Python (LSTM)",
        "MySQL",
        "JavaScript",
        "HTML & CSS",
      ],
      repoUrl: "https://github.com/nofa054/project-qos",
    },
    {
      id: "webcraft-pos",
      title:
        "WebCraft POS — Aplikasi Kasir (Point of Sale) & Manajemen Stok",
      category: "Web & Database",
      role: "Fullstack Web Developer",
      imageUrl: "/projects/webcraft-pos.jpg",
      description:
        "Aplikasi kasir berbasis web yang dirancang untuk membantu pencatatan transaksi penjualan, pengelolaan stok barang, dan rekap laporan secara lebih rapi dibandingkan pencatatan manual. Dibangun menggunakan Laravel dan MySQL dengan struktur database relasional untuk mencatat detail produk, riwayat transaksi, serta menyediakan antarmuka kasir yang praktis digunakan.",
      tech: [
        "Laravel",
        "PHP",
        "MySQL",
        "JavaScript",
        "HTML & CSS",
      ],
      repoUrl: "https://github.com/nofa054/webcraft-pos",
    },
  ] as Project[],

  experiences: [
    {
      role: "Freelance Pengembang Website",
      organization:
        "LSP UNIMUS (Lembaga Sertifikasi Profesi Universitas Muhammadiyah Semarang) — Kota Semarang, Jawa Tengah",
      period: "November 2026",
      type: "Freelance",
      description: [
        "Membangun dan menyesuaikan antarmuka halaman utama, profil, skema sertifikasi, layanan, informasi, serta formulir dokumen sertifikasi (APL) menggunakan WordPress Elementor agar responsif, rapi, dan mudah dinavigasi pengguna.",
      ],
      skills: [
        "WordPress & Elementor",
        "HTML & CSS",
        "Desain Responsif",
        "Formulir Dokumen (APL)",
      ],
    },
    {
      role: "Web Developer Intern (Bagian Backend & Database)",
      organization:
        "Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes",
      period: "Program Magang",
      type: "Magang Instansi",
      description: [
        "Merancang struktur database relasional (MySQL) dan mengembangkan fitur backend pada sistem informasi manajemen aset RuangKu (SIMABAR) menggunakan PHP, Laravel, HTML, CSS, dan JavaScript untuk mengelola, memfilter kondisi barang, serta mengekspor laporan 800+ data aset inventaris instansi (Data KIB B).",
      ],
      skills: [
        "PHP & Laravel",
        "MySQL",
        "Backend Development",
        "HTML, CSS & JavaScript",
      ],
    },
    {
      role: "Sarjana Informatika — S1 Informatika (IPK 3.63 / 4.00)",
      organization: "Universitas Muhammadiyah Semarang (UNIMUS)",
      period: "2022 – 2026",
      type: "Pendidikan Tinggi",
      description: [
        "Menempuh pendidikan S1 Informatika dengan fokus pada pengembangan aplikasi web, perancangan sistem basis data relasional (Oracle SQL & MySQL), serta pengolahan data dan pemodelan Machine Learning berbasis Python (Long Short-Term Memory / LSTM) pada penelitian tugas akhir mengenai prediksi kualitas jaringan Wi-Fi.",
      ],
      skills: [
        "Web Development",
        "MySQL & Oracle SQL",
        "Python",
        "Machine Learning (LSTM)",
      ],
    },
  ] as Experience[],

  certifications: [
    {
      name: "Fundamental of Assistant Web Developer — Nasional",
      issuer: "KOMDIGI Digitalent (Digital Talent Academy)",
      year: "25 November 2026",
      imageUrl: "/certificates/komdigi-web-dev.png?v=2",
    },
    {
      name: "Konsep Pemrograman (Micro Skill)",
      issuer: "KOMDIGI Digitalent (Digital Talent Scholarship)",
      year: "25 November 2026",
      imageUrl: "/certificates/komdigi-pemrograman.png?v=2",
    },
    {
      name: "Database Programming with SQL",
      issuer: "Oracle Academy",
      year: "24 Juli 2023",
      imageUrl: "/certificates/oracle-sql.png",
    },
    {
      name: "Database Foundations (Final Exam Completion)",
      issuer: "Oracle Academy",
      year: "28 Juli 2023",
      imageUrl: "/certificates/oracle-foundations.png",
    },
    {
      name: "Python Fundamental (Skill Specialization — 37 Hours)",
      issuer: "MySkill",
      year: "1 November 2026",
      imageUrl: "/certificates/myskill-python.png",
    },
    {
      name: "SQL for Database & Query Specialization",
      issuer: "MySkill",
      year: "1 November 2026",
      imageUrl: "/certificates/myskill-sql.png",
    },
  ] as Certification[],
};
