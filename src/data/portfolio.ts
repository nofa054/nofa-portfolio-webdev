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
    role: "Web Developer — Frontend, Backend API & AI Integration",
    // Menjawab langsung kebutuhan Frontend Developer & Web Dev + AI Knowledge Base Assistant
    tagline:
      "Berfokus membangun dan merapikan aplikasi web modern (Next.js, React, Laravel), memisahkan arsitektur Frontend dengan REST API & database relasional, serta mengintegrasikan pemrosesan dokumen dan modul AI berbasis Python dengan perhatian penuh pada performa, SEO, keamanan data, dan dokumentasi.",
    heroChips: [
      "Next.js",
      "React",
      "JavaScript",
      "HTML & CSS",
      "PHP & Laravel",
      "REST API & Modular Architecture",
      "MySQL & Oracle SQL",
      "Python & AI Integration",
      "Web Performance & SEO",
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
      category: "Frontend & Modular Web Architecture",
      description:
        "Merapikan antarmuka aplikasi, memisahkan layer web & API, serta optimasi performa.",
      items: [
        { name: "Next.js, React & Modern JavaScript", level: 88 },
        { name: "HTML5, CSS3 & UI Refactoring (Merapikan Aplikasi)", level: 94 },
        { name: "Pemisahan Frontend & Integrasi REST API", level: 90 },
        { name: "Audit Web (Performa, SEO & Aksesibilitas)", level: 90 },
      ],
    },
    {
      category: "Backend API, Database & AI Integration",
      description:
        "Pembuatan API, pengelolaan database relasional, metadata dokumen, dan integrasi Python AI.",
      items: [
        { name: "Database Relasional (MySQL, Oracle SQL) & Metadata", level: 92 },
        { name: "Backend & REST API (Laravel, PHP & Konsep NestJS)", level: 90 },
        { name: "Integrasi Python AI / Machine Learning ke Web", level: 88 },
        { name: "Keamanan Data, Validasi & Ekstraksi Dokumen", level: 90 },
      ],
    },
    {
      category: "Refaktor, Pengujian & Dokumentasi",
      description:
        "Kesiapan mengambil alih pengembangan dari supervisor dengan kode rapi & terdokumentasi.",
      items: [
        { name: "Modularisasi Kode (Persiapan Microservices)", level: 88 },
        { name: "Pengujian Sistem (Testing) & Pemeliharaan Web", level: 92 },
        { name: "Dokumentasi Teknis & Adaptasi Cepat Codebase", level: 94 },
        { name: "Git & GitHub Workflow (@nofa054)", level: 90 },
      ],
    },
  ],

  projects: [
    {
      id: "simabar",
      title:
        "RuangKu (SIMABAR) — Sistem Informasi Manajemen Aset, Metadata Dokumen & Inventori",
      category: "Sistem Informasi",
      role: "Web Developer Intern (Backend, API & Database — Dinkominfotik Brebes)",
      imageUrl: "/projects/simabar-1.jpg",
      images: ["/projects/simabar-1.jpg", "/projects/simabar-2.png"],
      description:
        "Dikembangkan saat magang di Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes untuk merapikan dan memusatkan pengelolaan 800+ data aset beserta metadata dokumen inventaris (Data KIB B). Dibangun dengan memisahkan logika pengelolaan data backend/database relasional dan antarmuka web agar mendukung pencarian cepat, pemfilteran kondisi aset, validasi keamanan data, pengujian fungsionalitas, serta ekspor dokumen laporan secara terstruktur.",
      tech: [
        "Laravel",
        "PHP",
        "MySQL (Relational DB)",
        "REST API & Metadata",
        "JavaScript",
        "HTML & CSS",
      ],
      repoUrl: "https://github.com/rinarin-o-o/Simabar",
    },
    {
      id: "project-qos",
      title:
        "Integrasi Web & AI Prediction Engine — Dashboard Monitoring Kualitas Jaringan (LSTM)",
      category: "Web Application",
      role: "Fullstack Web & AI Integration Developer (Skripsi)",
      imageUrl: "/projects/project-qos.jpg",
      description:
        "Mengimplementasikan pemisahan arsitektur antara antarmuka aplikasi web (Laravel) dengan layanan pemrosesan AI/Machine Learning berbasis Python (Long Short-Term Memory). Sistem ini mengekstraksi dan memproses data parameter jaringan secara real-time, menyimpannya ke dalam database terstruktur, lalu menyajikan hasil analisis dan prediksi cerdas melalui endpoint terintegrasi yang terdokumentasi dan mudah dipelihara.",
      tech: [
        "Laravel (Blade)",
        "Python (AI / LSTM)",
        "API & Service Separation",
        "MySQL Database",
        "JavaScript",
        "HTML & CSS",
      ],
      repoUrl: "https://github.com/nofa054/project-qos",
    },
    {
      id: "webcraft-pos",
      title:
        "WebCraft POS — Aplikasi Web Transaksi, Katalog & Pelaporan Modular",
      category: "Web & Database",
      role: "Web & Database Developer",
      imageUrl: "/projects/webcraft-pos.jpg",
      description:
        "Merancang dan merapikan arsitektur aplikasi Point of Sale (POS) berbasis web dengan memisahkan modul layanan transaksi kasir, manajemen katalog & stok, serta pembuatan dokumen laporan/struk. Dilengkapi validasi keamanan input data, struktur database relasional yang bersih, serta antarmuka responsif dengan performa muat yang optimal.",
      tech: [
        "Laravel",
        "PHP",
        "MySQL (Relational DB)",
        "Modular Architecture",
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
        "Mengambil alih dan mengeksekusi pengembangan serta perapian antarmuka halaman utama, profil, skema sertifikasi, layanan, struktur informasi, hingga pengelolaan formulir dokumen sertifikasi (APL) agar responsif, memenuhi standar performa, SEO, dan aksesibilitas, serta mudah dinavigasi pengguna.",
      ],
      skills: [
        "Web Maintenance & Audit",
        "Pengelolaan Dokumen (APL)",
        "SEO & Aksesibilitas",
        "WordPress & Elementor",
        "HTML & CSS",
      ],
    },
    {
      role: "Web Developer Intern (Bagian Backend & Database)",
      organization:
        "Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes",
      period: "Program Magang",
      type: "Magang Instansi",
      description: [
        "Merancang struktur database relasional (MySQL), memisahkan modul pengelolaan data backend dengan tampilan frontend pada sistem informasi RuangKu (SIMABAR), serta melaksanakan pengujian, validasi keamanan data, dan penyusunan dokumentasi teknis untuk pengelolaan 800+ data aset inventaris instansi (Data KIB B) sesuai arahan supervisor.",
      ],
      skills: [
        "Backend & API",
        "Relational Database (MySQL)",
        "Laravel & PHP",
        "Testing & Dokumentasi",
        "Keamanan Data",
      ],
    },
    {
      role: "Sarjana Informatika — S1 Informatika (IPK 3.63 / 4.00)",
      organization: "Universitas Muhammadiyah Semarang (UNIMUS)",
      period: "Pendidikan S1",
      type: "Pendidikan Tinggi",
      description: [
        "Menempuh pendidikan S1 Informatika dengan fokus pada rekayasa perangkat lunak, arsitektur web modern (Next.js, React, Laravel), perancangan sistem basis data relasional (Oracle SQL & MySQL), serta integrasi model kecerdasan buatan (Python) ke dalam aplikasi web.",
      ],
      skills: ["Next.js & React", "Laravel", "Oracle & MySQL", "Python AI Integration"],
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
