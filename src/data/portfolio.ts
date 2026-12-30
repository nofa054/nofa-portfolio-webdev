import type { TechIconKey } from "@/components/TechIcon";

export interface SkillItem {
  name: string;
  icon?: TechIconKey;
  accent?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  category:
    | "Web & Database"
    | "Web Application"
    | "Sistem Informasi"
    | "Data & Excel";
  description: string;
  role: string;
  imageUrl: string;
  images?: string[];
  tech: string[];
  excelUrl?: string;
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
    role: "Web Developer & Pengembang Sistem Informasi",
    tagline:
      "Berfokus pada pembuatan website, pengelolaan data, dan sistem informasi menggunakan PHP, Laravel, JavaScript, Next.js, Python, dan SQL. Berpengalaman dalam magang Web Developer (backend & database) serta proyek freelance.",
    heroChips: [
      "PHP",
      "Laravel",
      "JavaScript",
      "Next.js",
      "React",
      "HTML & CSS",
      "Tailwind CSS",
      "Python",
      "MySQL / SQL",
      "Microsoft Excel",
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
    cvUrl: "/CV_Nofa_Amandasari.pdf",
  },

  stats: [
    { label: "IPK Akademik", value: "3.63", sub: "Skala 4.00 • UNIMUS" },
    { label: "Proyek & Karya", value: "5+", sub: "Web, Database & Data Excel" },
    { label: "Sertifikat", value: "7+", sub: "Komdigi, Oracle Academy & MySkill" },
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
      category: "Pemrograman & Web",
      description:
        "Teknologi utama untuk membangun antarmuka responsif, logika server, REST API, dan integrasi web.",
      items: [
        { name: "PHP", icon: "php", accent: "#777BB4" },
        { name: "Laravel", icon: "laravel", accent: "#FF2D20" },
        { name: "JavaScript", icon: "javascript", accent: "#F7DF1E" },
        { name: "React.js", icon: "react", accent: "#61DAFB" },
        { name: "Next.js", icon: "nextjs", accent: "#FFFFFF" },
        { name: "HTML", icon: "html", accent: "#E34F26" },
        { name: "CSS", icon: "css", accent: "#1572B6" },
        { name: "Tailwind CSS", icon: "tailwind", accent: "#38BDF8" },
        { name: "Bootstrap 5", icon: "bootstrap", accent: "#7952B3" },
        { name: "Python", icon: "python", accent: "#3776AB" },
        { name: "Flask", icon: "flask", accent: "#E88C5D" },
        { name: "WordPress", icon: "wordpress", accent: "#21759B" },
        { name: "REST API", accent: "#E88C5D" },
        { name: "Arsitektur MVC", accent: "#E88C5D" },
        { name: "Auth & Proteksi CSRF", accent: "#E88C5D" },
      ],
    },
    {
      category: "Database, Data & Produktivitas",
      description:
        "Perancangan basis data relasional, pengolahan query, serta visualisasi dan analisis data.",
      items: [
        { name: "SQL", accent: "#E88C5D" },
        { name: "MySQL / MariaDB", icon: "mysql", accent: "#4479A1" },
        { name: "Oracle", icon: "oracle", accent: "#F80000" },
        { name: "Microsoft Excel", icon: "excel", accent: "#217346" },
        { name: "Power BI", icon: "powerbi", accent: "#F2C811" },
      ],
    },
    {
      category: "Alat & Alur Kerja",
      description:
        "Perangkat pengembangan untuk kolaborasi kode, debugging, dan dokumentasi proyek.",
      items: [
        { name: "Git", icon: "git", accent: "#F05032" },
        { name: "GitHub", icon: "github", accent: "#FFFFFF" },
        { name: "Node.js", icon: "nodejs", accent: "#5FA04E" },
        { name: "VS Code", icon: "vscode", accent: "#007ACC" },
        { name: "Debugging & Dokumentasi", accent: "#E88C5D" },
      ],
    },
    {
      category: "Non-Teknis & Bahasa",
      description:
        "Keterampilan kerja tim, komunikasi, dan kesiapan beradaptasi di lingkungan kerja IT.",
      items: [
        { name: "Pemecahan Masalah" },
        { name: "Komunikasi" },
        { name: "Kerja Sama Tim" },
        { name: "Cepat Belajar & Adaptif" },
        { name: "Bahasa Indonesia (Aktif)" },
        { name: "Bahasa Inggris (Dasar)" },
      ],
    },
  ] as SkillGroup[],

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
        "Dikembangkan saat magang di Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes untuk menggantikan pencatatan inventaris yang sebelumnya masih tersebar. Melalui perancangan database relasional MySQL serta pengembangan fitur backend menggunakan PHP, sistem ini memusatkan pengelolaan 800+ data aset instansi (Data KIB B) lengkap dengan fitur pencarian cepat, pemfilteran kondisi barang, mutasi aset, serta ekspor laporan.",
      tech: [
        "PHP",
        "MySQL / MariaDB",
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
        "Penelitian tugas akhir untuk memantau kondisi jaringan Wi-Fi secara berkala sekaligus memprediksi kualitas koneksi berdasarkan parameter Quality of Service (Throughput, Delay, Jitter, dan Packet Loss). Saya membangun dashboard berbasis Laravel (MVC) dan Tailwind CSS yang terhubung dengan REST API Python (Flask) berisi model Long Short-Term Memory (LSTM) untuk menampilkan grafik real-time dan hasil prediksi secara otomatis.",
      tech: [
        "Laravel (MVC)",
        "PHP",
        "Tailwind CSS",
        "Python (Flask REST API & LSTM)",
        "MySQL / MariaDB",
        "JavaScript",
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
        "Aplikasi kasir berbasis web yang dirancang untuk membantu pencatatan transaksi penjualan, pengelolaan stok barang, dan rekap laporan UMKM secara terstruktur. Dibangun menggunakan PHP 8 dengan arsitektur MVC, MySQL PDO, dan Bootstrap 5, serta dilengkapi autentikasi berbasis role (RBAC), password hashing, proteksi CSRF, dan ekspor laporan Excel maupun PDF.",
      tech: [
        "PHP 8 (MVC)",
        "MySQL (PDO)",
        "Security (RBAC & CSRF)",
        "Bootstrap 5",
        "JavaScript",
      ],
      repoUrl: "https://github.com/nofa054/webcraft-pos",
    },
    {
      id: "ai-restaurant",
      title: "AI Restaurant — Sistem Manajemen & Asisten Restoran",
      category: "Web Application",
      role: "Fullstack Web Developer",
      imageUrl: "/projects/resto-1.png",
      images: ["/projects/resto-1.png", "/projects/resto-2.png"],
      description:
        "Aplikasi manajemen restoran berbasis web untuk mengelola kategori dan daftar menu, pencatatan penjualan harian, ulasan pelanggan, serta dukungan dashboard administrasi. Sistem mengintegrasikan frontend Next.js dengan backend Laravel REST API dan fitur kecerdasan buatan untuk membantu menghasilkan deskripsi menu serta menyediakan asisten percakapan berbasis Gemini.",
      tech: [
        "Laravel 13",
        "Next.js 16",
        "React",
        "REST API",
        "Gemini AI",
        "Tailwind CSS",
        "TypeScript",
      ],
      repoUrl: "https://github.com/nofa054/ai-restaurant",
    },
    {
      id: "online-retail-rfm",
      title:
        "Analisis Segmentasi Pelanggan (RFM) & Laporan Interaktif Excel",
      category: "Data & Excel",
      role: "Data & Excel Analyst",
      imageUrl: "/projects/rfm-excel.png",
      images: [
        "/projects/rfm-excel.png",
        "/projects/rfm-dashboard.jpg",
        "/projects/rfm-pareto.png",
      ],
      description:
        "Mengolah 779.425 transaksi ritel bersih (5.878 pelanggan dari 41 negara) untuk mengelompokkan segmen pelanggan dan menemukan kontributor pendapatan utama. Menggunakan SQLite untuk kueri analitik, Python (K-Means Clustering K=4 & analisis Pareto 80/20), serta menyusun dashboard dan laporan Microsoft Excel 4 sheet lengkap dengan rumus dinamis (COUNTA, SUM, AVERAGE, COUNTIF), conditional formatting, dan 4 grafik bawaan.",
      tech: [
        "Microsoft Excel",
        "SQL / SQLite",
        "Python (K-Means)",
        "Pareto Analysis",
        "HTML Dashboard",
      ],
      excelUrl: "/files/rfm_segmentation.xlsx",
      repoUrl: "https://github.com/nofa054/Online-Retail-II-UCI",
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
        "Membangun dan menyesuaikan halaman utama, profil, skema sertifikasi, layanan, dan informasi menggunakan WordPress Elementor agar responsif, rapi, dan mudah dinavigasi pengguna.",
      ],
      skills: [
        "WordPress & Elementor",
        "Desain Responsif",
      ],
    },
    {
      role: "Web Developer Intern (Bagian Backend & Database)",
      organization:
        "Dinas Komunikasi, Informatika dan Statistik (Dinkominfotik) Kabupaten Brebes",
      period: "Program Magang",
      type: "Magang Instansi",
      description: [
        "Merancang struktur database relasional (MySQL) dan mengembangkan fitur backend pada sistem informasi manajemen aset RuangKu (SIMABAR) menggunakan PHP, HTML, CSS, dan JavaScript untuk mengelola, memfilter kondisi barang, serta mengekspor laporan 800+ data aset inventaris instansi (Data KIB B).",
      ],
      skills: [
        "PHP",
        "MySQL / MariaDB",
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
    {
      name: "Microsoft Excel Basic (Skill Specialization — 8 Hours)",
      issuer: "MySkill",
      year: "2 November 2026",
      imageUrl: "/certificates/myskill-excel.png",
    },
  ] as Certification[],
};
