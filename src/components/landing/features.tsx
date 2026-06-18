"use client";

import {
  Palette,
  Globe,
  GraduationCap,
  Smartphone,
  Users,
  ShieldCheck,
  School,
  BookOpen,
} from "lucide-react";

const jenjangFeatures = [
  {
    jenjang: "PAUD",
    color: "bg-orange-500",
    textColor: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    features: [
      "Desain ceria dengan ilustrasi binatang & warna",
      "Galeri kegiatan bermain & belajar",
      "Info pendaftaran siswa baru",
      "Profil guru & tenaga pendidik",
    ],
  },
  {
    jenjang: "TK",
    color: "bg-orange-500",
    textColor: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    features: [
      "Tampilan penuh warna & animasi ramah anak",
      "Album kegiatan harian & foto siswa",
      "Info PPDB & formulir online",
      "Kontak & lokasi sekolah",
    ],
  },
  {
    jenjang: "SD / MI",
    color: "bg-blue-500",
    textColor: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    features: [
      "Portal info akademik & kurikulum",
      "Jadwal pelajaran interaktif",
      "Pengumuman & berita sekolah",
      "Gallery prestasi & ekstrakurikuler",
    ],
  },
  {
    jenjang: "SMP / MTS",
    color: "bg-purple-500",
    textColor: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    features: [
      "Sistem PPDB online terintegrasi",
      "Portal alumni & jejaring sosial",
      "Direktori staf & guru",
      "Modul e-learning dasar",
    ],
  },
  {
    jenjang: "SMA / SMK / MA",
    color: "bg-emerald-500",
    textColor: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    features: [
      "E-learning & manajemen tugas",
      "BK Online & konseling",
      "Info jurusan & karier",
      "Sistem informasi akademik lengkap",
    ],
  },
  {
    jenjang: "SLB",
    color: "bg-rose-500",
    textColor: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    features: [
      "Desain ramah & aksesibel",
      "Informasi layanan khusus",
      "Galeri kegiatan terapi & belajar",
      "Kontak & layanan pendaftaran",
    ],
  },
];

const features = [
  {
    title: "Desain Eksklusif",
    desc: "Template modern yang dirancang khusus untuk setiap jenjang pendidikan.",
    icon: Palette,
  },
  {
    title: "Domain .sch.id",
    desc: "Domain resmi pendidikan Indonesia yang kredibel dan terpercaya.",
    icon: Globe,
  },
  {
    title: "PPDB Online",
    desc: "Sistem penerimaan siswa baru online yang mudah & transparan.",
    icon: GraduationCap,
  },
  {
    title: "Responsive Mobile",
    desc: "Tampil sempurna di semua perangkat, dari HP hingga desktop.",
    icon: Smartphone,
  },
  {
    title: "Manajemen Konten",
    desc: "Kelola berita, galeri, dan konten dengan mudah tanpa coding.",
    icon: Users,
  },
  {
    title: "Keamanan & Backup",
    desc: "SSL, backup rutin, dan hosting cloud yang aman & handal.",
    icon: ShieldCheck,
  },
];

export function Features() {
  return (
    <section id="layanan" className="py-24 bg-emerald-50/30 relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold mb-6 uppercase tracking-[0.15em]">
            <School className="w-4 h-4" />
            Layanan Berdasarkan Jenjang
          </span>
          <h2 className="text-[32px] md:text-[44px] font-black tracking-[-0.03em] text-emerald-950 font-heading leading-[1.1] mb-5">
            Solusi Tepat untuk{" "}
            <span className="text-emerald-600">Setiap Jenjang</span>
          </h2>
          <p className="text-[15px] text-gray-500 font-medium leading-relaxed">
            Setiap jenjang pendidikan memiliki kebutuhan berbeda. Kami hadirkan fitur 
            yang relevan untuk PAUD, TK, SD/MI, SMP/MTS, SMA/SMK/MA, hingga SLB.
          </p>
        </div>

        {/* Jenjang Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-20">
          {jenjangFeatures.map((j, idx) => (
            <div key={idx} className={`rounded-xl border ${j.border} ${j.bg} p-5 hover:shadow-lg transition-all`}>
              <div className={`w-8 h-8 rounded-lg ${j.color} flex items-center justify-center text-white text-xs font-black mb-3`}>
                {j.jenjang.split(" / ")[0].split(" ")[0]}
              </div>
              <h3 className={`font-bold text-sm mb-3 ${j.textColor}`}>{j.jenjang}</h3>
              <ul className="space-y-1.5">
                {j.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                    <div className={`w-3 h-3 rounded-full ${j.color}/20 flex items-center justify-center shrink-0 mt-0.5`}>
                      <div className={`w-1 h-1 rounded-full ${j.color}`} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Main Features Grid */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold uppercase tracking-[0.15em]">
            <BookOpen className="w-4 h-4" />
            Keunggulan Layanan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl border border-emerald-100/60 bg-white hover:border-emerald-200 hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                <feature.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base font-bold text-emerald-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}