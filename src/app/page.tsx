"use client";

import React, { useState } from "react";
import { portfolioData, Certification } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";
import {
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Download,
  Menu,
  X,
  ArrowUpRight,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Wrench,
  Sparkles,
  Layers,
  Globe,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function PortfolioPage() {
  const { profile, stats, skills, projects, experiences, certifications } =
    portfolioData;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState<string>("Semua");
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [activeCertificate, setActiveCertificate] =
    useState<Certification | null>(null);
  const [slideIndex, setSlideIndex] = useState<Record<string, number>>({});
  const [cardTransform, setCardTransform] = useState<string>("");
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setCardTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
    );
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35,
    });
  };

  const handleCardMouseLeave = () => {
    setCardTransform("");
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="relative min-h-screen bg-[#0C0A09] text-[#F5F2EB]">
      {/* Soft Warm Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-[#E06D3B]/15 blur-[150px]" />
        <div className="absolute bottom-10 right-1/4 h-[450px] w-[450px] rounded-full bg-[#D4A373]/10 blur-[150px]" />
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-40 border-b border-[#26201B] bg-[#0C0A09]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="text-lg font-extrabold tracking-tight text-[#FAF7F2]">
              Nofa Amandasari
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B0A4]">
            <a href="#about" className="hover:text-[#FAF7F2] transition">
              Tentang
            </a>
            <a href="#skills" className="hover:text-[#FAF7F2] transition">
              Keahlian
            </a>
            <a href="#projects" className="hover:text-[#FAF7F2] transition">
              Proyek
            </a>
            <a href="#certificates" className="hover:text-[#FAF7F2] transition">
              Sertifikat
            </a>
            <a href="#experience" className="hover:text-[#FAF7F2] transition">
              Pengalaman
            </a>
            <a href="#contact" className="hover:text-[#FAF7F2] transition">
              Kontak
            </a>
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E06D3B] to-[#E89B5D] px-5 py-2 text-xs font-bold text-[#0C0A09] shadow-lg shadow-[#E06D3B]/20 hover:brightness-110 transition"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg border border-[#26201B] p-2 text-[#F5F2EB]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#26201B] bg-[#161311] px-5 py-4 space-y-2">
            {[
              { label: "Tentang", href: "#about" },
              { label: "Keahlian", href: "#skills" },
              { label: "Proyek", href: "#projects" },
              { label: "Sertifikat", href: "#certificates" },
              { label: "Pengalaman", href: "#experience" },
              { label: "Kontak", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-[#FAF7F2] hover:text-[#E88C5D]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================= HERO SECTION ================= */}
        <section className="py-12 md:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Lokasi di Paling Atas */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E88C5D]/30 bg-[#E88C5D]/12 px-3.5 py-1 text-xs font-semibold text-[#F3B391]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{profile.location}</span>
              </div>

              {/* Halo, Saya (Besar) + Nama */}
              <h1 className="tracking-tight leading-[1.08]">
                <span className="block text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 text-[#FAF7F2]">
                  Halo, Saya
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-[64px] font-extrabold text-[#E88C5D]">
                  {profile.name}
                </span>
              </h1>

              {/* Static Role Title */}
              <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#FAF7F2]">
                {profile.role}
              </p>

              {/* 1 Kalimat Padat */}
              <p className="mt-4 max-w-xl text-justify text-sm sm:text-base leading-relaxed text-[#B8B0A4]">
                {profile.tagline}
              </p>

              {/* Skill Chips */}
              <div className="mt-5 flex flex-wrap gap-2 max-w-xl">
                {profile.heroChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#26201B] px-3.5 py-1.5 text-xs font-medium text-[#B8B0A4]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {/* Tombol */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E06D3B] to-[#E89B5D] px-7 py-3.5 text-sm font-bold text-[#0C0A09] shadow-lg shadow-[#E06D3B]/20 hover:brightness-110 transition"
                >
                  <span>Lihat Karya & Proyek</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#332B25] bg-[#161311] px-6 py-3.5 text-sm font-semibold text-[#F5F2EB] hover:border-[#E88C5D]/50 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Unduh CV</span>
                </a>
              </div>
            </div>

            {/* Kartu Foto (Diam saat biasa, miring & mengkilap saat disentuh) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-3 rounded-3xl bg-[#E06D3B]/15 blur-2xl opacity-80" />
                <div
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  style={{
                    transform:
                      cardTransform ||
                      "perspective(1000px) rotateX(0deg) rotateY(0deg)",
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-[#26201B] bg-stone-950 shadow-2xl transition-transform duration-200 ease-out cursor-pointer"
                >
                  <div className="gloss-beam-hover pointer-events-none absolute inset-y-0 z-20 w-1/2" />
                  <div
                    style={{
                      opacity: glarePos.opacity,
                      background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.4), transparent 60%)`,
                    }}
                    className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
                  />
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      className="h-full w-full object-cover object-top select-none"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TENTANG SAYA ================= */}
        <section id="about" className="py-20 border-t border-[#26201B]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
                Tentang Saya
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-justify text-base sm:text-lg leading-relaxed text-[#B8B0A4]">
                Saya merupakan lulusan S1 Informatika Universitas Muhammadiyah
                Semarang (IPK 3.63 / 4.00) dengan pengalaman magang Web
                Developer (backend dan database) serta proyek freelance.
                Menguasai PHP, Laravel, JavaScript, Next.js, Python, SQL, dan
                Microsoft Excel, serta tertarik pada bidang IT dan pengembangan
                web—terutama pembuatan website, pengelolaan data, dan sistem
                informasi.
              </p>

              <p className="text-justify text-sm sm:text-base leading-relaxed text-[#B8B0A4]">
                Melalui pengalaman freelance, magang, dan proyek kuliah, saya
                telah mengerjakan pengembangan serta penataan halaman utama,
                profil, skema sertifikasi, layanan, dan informasi untuk website
                LSP UNIMUS menggunakan WordPress Elementor, membangun modul
                backend dan database pada sistem manajemen aset RuangKu
                (SIMABAR) di Dinkominfotik Kabupaten Brebes untuk mengelola 800+
                data inventaris, hingga mengintegrasikan dashboard Laravel
                dengan model prediksi kualitas jaringan berbasis Python (LSTM)
                untuk tugas akhir.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#26201B]">
                {stats.map((st, i) => (
                  <div key={i}>
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#E88C5D]">
                      {st.value}
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#FAF7F2]">
                      {st.label}
                    </p>
                    <p className="text-xs text-[#78716C]">{st.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= KEAHLIAN TEKNIS (SETELAH TENTANG SAYA) ================= */}
        <section id="skills" className="py-20 border-t border-[#26201B]">
          <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
                Keahlian Teknis
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#8C837A]">
                Teknologi dan praktik kerja yang diterapkan langsung pada proyek web &amp; repositori GitHub.
              </p>
            </div>

            {/* Filter Tab Interaktif */}
            <div className="flex flex-wrap gap-2">
              {["Semua", ...skills.map((g) => g.category)].map((tab) => {
                const isActive = activeSkillTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveSkillTab(tab)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-[#E06D3B] to-[#E89B5D] text-[#0C0A09] shadow-md shadow-[#E06D3B]/20"
                        : "border border-[#29231E] bg-[#161311] text-[#B8B0A4] hover:border-[#E88C5D]/40 hover:text-[#FAF7F2]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {skills
              .filter(
                (group) =>
                  activeSkillTab === "Semua" || group.category === activeSkillTab
              )
              .map((group) => {
                const origIdx = skills.findIndex(
                  (s) => s.category === group.category
                );
                const icons = [Code2, Database, Wrench, Sparkles];
                const Icon = icons[origIdx % icons.length];
                const colSpans = [
                  "lg:col-span-7",
                  "lg:col-span-5",
                  "lg:col-span-5",
                  "lg:col-span-7",
                ];
                const cardGradients = [
                  "from-[#1D1410] via-[#14100E] to-[#0D0B0A]",
                  "from-[#191411] via-[#13100E] to-[#0C0A0A]",
                  "from-[#161311] via-[#12100E] to-[#0C0A09]",
                  "from-[#1A1411] via-[#14100E] to-[#0D0B0A]",
                ];
                const microBadges = [
                  "WEB • API • MVC",
                  "SQL • EXCEL • BI",
                  "GIT • NODE • TOOLS",
                  "SOFT SKILLS • BAHASA",
                ];

                const spanClass =
                  activeSkillTab === "Semua"
                    ? colSpans[origIdx % colSpans.length]
                    : "lg:col-span-12";

                const isNonTechnicalCard = origIdx === 3;

                const renderFallbackIcon = (skillName: string) => {
                  if (skillName.includes("API")) {
                    return <Globe className="h-4 w-4 text-[#E88C5D]" />;
                  }
                  if (skillName.includes("MVC")) {
                    return <Layers className="h-4 w-4 text-[#E88C5D]" />;
                  }
                  if (skillName.includes("SQL")) {
                    return <Database className="h-4 w-4 text-[#E88C5D]" />;
                  }
                  if (skillName.includes("CSRF") || skillName.includes("Auth")) {
                    return <ShieldCheck className="h-4 w-4 text-[#E88C5D]" />;
                  }
                  return <Wrench className="h-4 w-4 text-[#E88C5D]" />;
                };

                return (
                  <div
                    key={group.category}
                    className={`${spanClass} group relative overflow-hidden rounded-[28px] border border-[#29231E] bg-gradient-to-br ${
                      cardGradients[origIdx % cardGradients.length]
                    } p-7 sm:p-8 hover:border-[#E88C5D]/45 transition duration-300`}
                  >
                    {/* Kilau halus saat disentuh */}
                    <div className="gloss-beam-hover pointer-events-none absolute inset-y-0 z-10 w-1/2 opacity-35" />
                    {/* Ambient corner aura */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#E06D3B]/10 blur-3xl group-hover:bg-[#E06D3B]/20 transition duration-500" />
                    {/* Watermark angka editorial */}
                    <span className="pointer-events-none select-none absolute -bottom-5 right-6 font-serif-editorial italic text-[92px] leading-none text-[#E88C5D]/[0.06] group-hover:text-[#E88C5D]/[0.12] transition duration-500">
                      0{origIdx + 1}
                    </span>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E88C5D]/25 bg-[#E88C5D]/10 text-[#E88C5D]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#FAF7F2]">
                            {group.category}
                          </h3>
                          <p className="mt-0.5 text-xs sm:text-sm text-[#8C837A]">
                            {group.description}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-[#2D251F] bg-[#0C0A09]/70 px-3 py-1 font-mono text-[10px] tracking-widest text-[#E88C5D]/80">
                        {microBadges[origIdx % microBadges.length]}
                      </span>
                    </div>

                    {isNonTechnicalCard ? (
                      <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[#26201B]/80">
                        {group.items.map((sk) => (
                          <div
                            key={sk.name}
                            className="flex items-center gap-3 rounded-2xl border border-[#2D251F]/80 bg-[#0C0A09]/60 px-4 py-3 text-xs sm:text-[13px] font-medium text-[#F5F2EB] transition duration-200 hover:border-[#E88C5D]/50 hover:bg-[#1A1411]"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E88C5D]" />
                            <span>{sk.name}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative z-10 mt-6 flex flex-wrap gap-2.5 pt-5 border-t border-[#26201B]/80">
                        {group.items.map((sk) => (
                          <div
                            key={sk.name}
                            className="group/chip inline-flex items-center gap-2.5 rounded-2xl border border-[#322922] bg-[#0C0A09]/80 px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#F5F2EB] transition duration-200 hover:-translate-y-0.5 hover:border-[#E88C5D]/55 hover:bg-[#1A1411]"
                          >
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#2B231D] bg-[#161311] transition duration-200 group-hover/chip:scale-105"
                              style={
                                sk.accent
                                  ? {
                                      boxShadow: `0 0 14px -4px ${sk.accent}55`,
                                    }
                                  : undefined
                              }
                            >
                              {sk.icon ? (
                                <TechIcon
                                  name={sk.icon}
                                  className="h-[18px] w-[18px]"
                                />
                              ) : (
                                renderFallbackIcon(sk.name)
                              )}
                            </span>
                            <span>{sk.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </section>

        {/* ================= PROYEK & PENELITIAN ================= */}
        <section id="projects" className="py-20 border-t border-[#26201B]">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
                Proyek & Penelitian
              </h2>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#E88C5D] hover:underline"
            >
              <Github className="h-4 w-4" />
              <span>Lihat Repositori di github.com/{profile.githubUsername}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-10">
            {projects.map((project, idx) => {
              const isPhotoRight = idx % 2 === 0;
              const imgList =
                project.images && project.images.length > 0
                  ? project.images
                  : [project.imageUrl];
              const currentSlide = (slideIndex[project.id] ?? 0) % imgList.length;
              const activeImg = imgList[currentSlide];

              const nextSlide = (e: React.MouseEvent) => {
                e.stopPropagation();
                setSlideIndex((prev) => ({
                  ...prev,
                  [project.id]: ((prev[project.id] ?? 0) + 1) % imgList.length,
                }));
              };

              const prevSlide = (e: React.MouseEvent) => {
                e.stopPropagation();
                setSlideIndex((prev) => ({
                  ...prev,
                  [project.id]:
                    ((prev[project.id] ?? 0) - 1 + imgList.length) %
                    imgList.length,
                }));
              };

              return (
                <div
                  key={project.id}
                  className="group grid grid-cols-1 lg:grid-cols-12 items-center overflow-hidden rounded-3xl border border-[#29231E] bg-[#161311]/90 hover:border-[#D97742]/50 transition duration-300"
                >
                  {/* Kolom Foto Proyek (Dengan Slider Jika Ada >1 Foto) */}
                  <div
                    onClick={() =>
                      setActiveCertificate({
                        name: `${project.title}${
                          imgList.length > 1
                            ? ` (Slide ${currentSlide + 1}/${imgList.length})`
                            : ""
                        }`,
                        issuer: project.category,
                        year: project.tech.join(" • "),
                        imageUrl: activeImg,
                      })
                    }
                    className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#0C0A09] p-3 lg:col-span-5 flex items-center justify-center ${
                      isPhotoRight
                        ? "lg:order-2 lg:border-l border-b lg:border-b-0 border-[#26201B]"
                        : "lg:order-1 lg:border-r border-b lg:border-b-0 border-[#26201B]"
                    }`}
                  >
                    <img
                      src={activeImg}
                      alt={project.title}
                      className="h-full w-full rounded-xl object-contain transition duration-500"
                    />

                    {/* Tombol Slide Sebelumnya & Selanjutnya (Jika >1 Foto) */}
                    {imgList.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={prevSlide}
                          aria-label="Slide Sebelumnya"
                          className="absolute left-5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white shadow-lg hover:bg-[#E88C5D] hover:text-black transition"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={nextSlide}
                          aria-label="Slide Selanjutnya"
                          className="absolute right-5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white shadow-lg hover:bg-[#E88C5D] hover:text-black transition"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>

                        {/* Indikator Titik Slide di Bawah Foto */}
                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 backdrop-blur-sm">
                          {imgList.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSlideIndex((prev) => ({
                                  ...prev,
                                  [project.id]: dotIdx,
                                }));
                              }}
                              aria-label={`Slide ${dotIdx + 1}`}
                              className={`h-2 rounded-full transition-all ${
                                currentSlide === dotIdx
                                  ? "w-5 bg-[#E88C5D]"
                                  : "w-2 bg-white/40 hover:bg-white/70"
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Kolom Penjelasan (1 Paragraf Gabungan Masalah + Solusi) */}
                  <div
                    className={`p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between space-y-5 ${
                      isPhotoRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-[#E88C5D]/12 px-3 py-1 font-semibold text-[#F3B391]">
                          {project.category}
                        </span>
                        <span className="font-mono text-[#78716C]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold leading-snug text-[#FAF7F2]">
                        {project.title}
                      </h3>

                      <p className="text-xs font-medium text-[#E88C5D]">
                        Peran: {project.role}
                      </p>

                      {/* 1 Paragraf Utuh (Masalah & Solusi Dijadikan Satu) */}
                      <p className="text-justify text-sm sm:text-base leading-relaxed text-[#B8B0A4] pt-1">
                        {project.description}
                      </p>
                    </div>

                    {/* Teknologi yang Digunakan & Link GitHub */}
                    <div className="border-t border-[#26201B] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#29231E] bg-[#0C0A09] px-3 py-1 text-xs font-medium text-[#FAF7F2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 shrink-0">
                        {project.excelUrl && (
                          <a
                            href={project.excelUrl}
                            download
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#332B25] bg-[#0C0A09] px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F2] hover:border-[#E88C5D]/60 transition"
                          >
                            <Download className="h-3.5 w-3.5 text-[#E88C5D]" />
                            <span>Unduh Contoh Excel</span>
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E88C5D] hover:underline"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Lihat di GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= GALERI SERTIFIKAT ================= */}
        <section id="certificates" className="py-20 border-t border-[#26201B]">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
                Sertifikat Kompetensi
              </h2>
            </div>
            <p className="text-xs text-[#78716C]">
              Klik pada gambar sertifikat untuk memperbesar tampilan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(showAllCerts ? certifications : certifications.slice(0, 6)).map(
              (cert, index) => (
                <div
                  key={index}
                  onClick={() => setActiveCertificate(cert)}
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-[#29231E] bg-[#161311]/90 hover:border-[#D97742]/50 transition duration-300"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-white p-2">
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-stone-900 shadow-lg">
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Perbesar</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E88C5D]">
                        {cert.issuer}
                      </span>
                      <span className="text-[11px] text-[#78716C]">
                        {cert.year}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm leading-snug text-[#FAF7F2]">
                      {cert.name}
                    </h3>
                  </div>
                </div>
              )
            )}
          </div>

          {certifications.length > 6 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#332B25] bg-[#161311] px-6 py-3 text-xs font-semibold text-[#F5F2EB] hover:border-[#E88C5D]/50 transition"
              >
                <span>
                  {showAllCerts
                    ? "Sembunyikan Sebagian Sertifikat"
                    : `Lihat Semua Sertifikat (${certifications.length})`}
                </span>
              </button>
            </div>
          )}
        </section>

        {/* ================= PENGALAMAN & STUDI (TIMELINE GARIS & BOLA DI KIRI) ================= */}
        <section id="experience" className="py-20 border-t border-[#26201B]">
          <div className="mb-10">
            <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
              Pengalaman & Studi
            </h2>
          </div>

          <div className="relative space-y-8 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-[2px] before:bg-gradient-to-b before:from-[#E88C5D] before:via-[#E88C5D]/40 before:to-transparent">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-11">
                {/* Bola Timeline di Kiri */}
                <span className="absolute left-1.5 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#E88C5D] bg-[#0C0A09] shadow-[0_0_12px_rgba(232,140,93,0.65)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E88C5D]" />
                </span>

                <div className="rounded-3xl border border-[#29231E] bg-[#161311]/90 p-6 sm:p-7 space-y-3 hover:border-[#D97742]/50 transition">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#E88C5D]/12 px-3 py-1 text-xs font-semibold text-[#F3B391]">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-[#78716C]">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#FAF7F2]">
                    {exp.role}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#E88C5D]">
                    {exp.organization}
                  </p>
                  <p className="text-justify text-xs sm:text-sm leading-relaxed text-[#B8B0A4] pt-1">
                    {exp.description[0]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[#29231E] bg-[#0C0A09] px-3 py-1 text-xs font-medium text-[#FAF7F2]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= KONTAK ================= */}
        <section id="contact" className="py-20 border-t border-[#26201B]">
          <div className="rounded-3xl border border-[#29231E] bg-[#161311]/90 p-8 sm:p-14 text-center">
            <h2 className="font-serif-editorial italic text-4xl sm:text-5xl font-normal text-[#FAF7F2]">
              Tertarik Bekerja Sama?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#B8B0A4]">
              Terbuka untuk kesempatan karir di bidang{" "}
              <strong className="text-[#FAF7F2]">
                Web Development, Pengelolaan Data, dan Pengembangan Sistem
                Informasi
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E06D3B] to-[#E89B5D] px-6 py-3.5 text-xs sm:text-sm font-bold text-[#0C0A09] shadow-lg shadow-[#E06D3B]/20 hover:brightness-110 transition"
              >
                <Mail className="h-4 w-4" />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#332B25] bg-[#161311] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F2EB] hover:border-[#E88C5D]/50 transition"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (@{profile.githubUsername})</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* LIGHTBOX SERTIFIKAT */}
      {activeCertificate && (
        <div
          onClick={() => setActiveCertificate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full overflow-hidden rounded-3xl border border-white/20 bg-stone-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <div>
                <h3 className="font-bold text-sm sm:text-base">
                  {activeCertificate.name}
                </h3>
                <p className="text-xs text-stone-400">
                  {activeCertificate.issuer} • {activeCertificate.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                className="rounded-lg border border-white/10 p-1.5 text-stone-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-white p-4">
              <img
                src={activeCertificate.imageUrl}
                alt={activeCertificate.name}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <footer className="relative z-10 border-t border-[#26201B] py-8 text-center text-xs text-[#78716C]">
        © {new Date().getFullYear()} {profile.name} — Universitas Muhammadiyah
        Semarang
      </footer>
    </div>
  );
}
