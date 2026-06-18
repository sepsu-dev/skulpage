"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Eye, Monitor, Smartphone, Tablet, Check, Sparkles } from "lucide-react";

const schoolTemplates = [
  {
    id: "paud",
    name: "PAUD Ceria",
    level: "PAUD",
    color: "bg-orange-500",
    textColor: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    desc: "Desain ceria penuh ilustrasi binatang dan warna-warni ramah anak.",
    features: ["Profil lembaga", "Galeri kegiatan", "Info pendaftaran", "Kontak & lokasi"],
    demoUrl: "https://paud.skul.page/demo",
  },
  {
    id: "tk",
    name: "TK Ceria",
    level: "TK",
    color: "bg-orange-500",
    textColor: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    desc: "Tampilan penuh warna dan animasi yang ramah untuk anak-anak TK.",
    features: ["Profil sekolah", "Album kegiatan", "Info PPDB TK", "Kontak & lokasi"],
    demoUrl: "https://tk.skul.page/demo",
  },
  {
    id: "sd",
    name: "SD Prestasi",
    level: "SD / MI",
    color: "bg-blue-500",
    textColor: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    desc: "Portal sekolah dasar dengan info akademik, prestasi, dan galeri.",
    features: ["Berita sekolah", "Jadwal pelajaran", "Data guru & staf", "Ekstrakurikuler"],
    demoUrl: "https://sd.skul.page/demo",
  },
  {
    id: "smp",
    name: "SMP Inspirasi",
    level: "SMP / MTS",
    color: "bg-purple-500",
    textColor: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    desc: "Website modern dengan PPDB online dan portal alumni terpadu.",
    features: ["PPDB Online", "Portal alumni", "Direktori guru", "Modul e-learning"],
    demoUrl: "https://smp.skul.page/demo",
  },
  {
    id: "sma",
    name: "SMA Gemilang",
    level: "SMA / SMK / MA",
    color: "bg-emerald-500",
    textColor: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    desc: "Solusi lengkap dengan e-learning, BK online, dan info jurusan.",
    features: ["E-learning", "BK Online", "Info jurusan", "SIAKAD"],
    demoUrl: "https://sma.skul.page/demo",
  },
  {
    id: "slb",
    name: "SLB Harapan",
    level: "SLB",
    color: "bg-rose-500",
    textColor: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    desc: "Desain ramah dan aksesibel untuk pendidikan khusus dan layanan SLB.",
    features: ["Profil sekolah", "Layanan khusus", "Galeri kegiatan", "Info pendaftaran"],
    demoUrl: "https://slb.skul.page/demo",
  },
];

const customPackages = [
  {
    name: "Paket Hemat",
    price: "499.000",
    period: "/tahun",
    popular: false,
    features: [
      "1 Template jenjang pilihan",
      "Domain .sch.id gratis 1 tahun",
      "Hosting cloud 1GB",
      "5 halaman utama",
      "Formulir kontak & galeri",
      "Support email & WA",
    ],
  },
  {
    name: "Paket Standar",
    price: "999.000",
    period: "/tahun",
    popular: true,
    features: [
      "Semua dari Paket Hemat",
      "Hosting cloud 5GB",
      "10 halaman utama",
      "PPDB Online sistem",
      "Portal alumni sederhana",
      "Gratis domain .sch.id 1 tahun",
      "Support prioritas",
    ],
  },
  {
    name: "Paket Lengkap",
    price: "1.999.000",
    period: "/tahun",
    popular: false,
    features: [
      "Semua dari Paket Standar",
      "Full custom desain",
      "E-learning module",
      "BK Online & konseling",
      "SIAKAD terintegrasi",
      "Hosting cloud 15GB",
      "Pelatihan staf & admin",
      "Dedicated support 24/7",
    ],
  },
];

export function Templates() {
  const [activeTab, setActiveTab] = useState("paud");
  const [deviceView, setDeviceView] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const activeTemplate = schoolTemplates.find((t) => t.id === activeTab) || schoolTemplates[0];

  return (
    <section id="template" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-10 right-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-sky-100/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold mb-6 uppercase tracking-[0.15em]">
            <Sparkles className="w-4 h-4" />
            Template & Demo
          </span>
          <h2 className="text-[32px] md:text-[44px] font-black tracking-[-0.03em] text-emerald-950 font-heading leading-[1.1] mb-5">
            Lihat Demo{" "}
            <span className="text-emerald-600">Template</span>{" "}
            Setiap Jenjang
          </h2>
          <p className="text-[15px] text-gray-500 font-medium leading-relaxed">
            Pilih jenjang pendidikan Anda, lihat demo langsung, dan kustomisasi sesuai 
            kebutuhan sekolah.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {schoolTemplates.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === t.id
                  ? `${t.bg} ${t.textColor} border ${t.border}`
                  : "bg-gray-50 text-gray-400 border border-transparent hover:border-gray-200 hover:text-gray-600"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${t.color} ${activeTab === t.id ? "" : "opacity-40"}`} />
              {t.level}
            </button>
          ))}
        </div>

        {/* Template Preview */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-2xl border border-emerald-100/80 shadow-lg overflow-hidden">
            {/* Preview Toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-emerald-100/60 bg-emerald-50/30">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2">Preview</span>
                <button
                  onClick={() => setDeviceView("desktop")}
                  className={`p-1.5 rounded-lg transition-colors ${deviceView === "desktop" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeviceView("tablet")}
                  className={`p-1.5 rounded-lg transition-colors ${deviceView === "tablet" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeviceView("mobile")}
                  className={`p-1.5 rounded-lg transition-colors ${deviceView === "mobile" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
              <Link
                href={activeTemplate.demoUrl}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Buka Demo
              </Link>
            </div>

            {/* Preview Content - Mockup */}
            <div className={`${deviceView === "mobile" ? "max-w-[320px] mx-auto" : deviceView === "tablet" ? "max-w-[640px] mx-auto" : "w-full"} transition-all duration-300`}>
              <div className={`bg-white p-6 ${deviceView === "mobile" ? "min-h-[400px]" : "min-h-[480px]"}`}>
                {/* Mockup Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-lg ${activeTemplate.color} flex items-center justify-center text-white text-[10px] font-black`}>
                      {activeTemplate.level.split(" / ")[0].split(" ")[0]}
                    </div>
                    <span className="text-xs font-bold text-gray-700">{activeTemplate.name}</span>
                  </div>
                  <div className="flex gap-3">
                    {["Beranda", "Profil", "Akademik", "Kontak"].map((m) => (
                      <span key={m} className="text-[10px] font-bold text-gray-400">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Hero Mockup */}
                <div className={`rounded-xl ${activeTemplate.bg} border ${activeTemplate.border} p-6 mb-4`}>
                  <div className={`w-14 h-7 rounded-lg ${activeTemplate.color} mb-3`} />
                  <div className="h-5 w-3/4 bg-gray-200/60 rounded-lg mb-2" />
                  <div className="h-3 w-1/2 bg-gray-200/40 rounded-lg" />
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 rounded-lg bg-gray-50 border border-gray-100" />
                  ))}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {activeTemplate.features.map((f, i) => (
                    <div key={i} className={`px-3 py-1.5 rounded-lg ${activeTemplate.bg} text-[10px] font-bold ${activeTemplate.textColor}`}>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Info & CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 bg-emerald-50 rounded-xl p-5 border border-emerald-100">
            <div>
              <h4 className="font-bold text-emerald-900 text-sm mb-1">{activeTemplate.name}</h4>
              <p className="text-xs text-gray-500">{activeTemplate.desc}</p>
            </div>
            <Link
              href={`https://wa.me/6281234567890?text=Halo%20Skul.page,%20saya%20tertarik%20dengan%20template%20${activeTemplate.level}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-all whitespace-nowrap shadow-sm"
            >
              <Eye className="w-4 h-4" />
              Request Custom {activeTemplate.level.split(" / ")[0]}
            </Link>
          </div>
        </div>

        {/* Customization Section */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-black text-emerald-950 mb-3">
              Semua Template{" "}
              <span className="text-emerald-600">Bisa Di-Custom</span>
            </h3>
            <p className="text-sm text-gray-500">
              Sesuaikan warna, logo, konten, dan fitur sesuai identitas sekolah Anda
            </p>
          </div>

          {/* Pricing */}
          <div id="harga" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {customPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border-2 p-6 relative transition-all hover:shadow-lg ${
                  pkg.popular
                    ? "border-emerald-500 bg-white shadow-md"
                    : "border-emerald-100/60 bg-white"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-emerald-600 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      Paling Laris
                    </span>
                  </div>
                )}

                <h3 className="text-sm font-bold text-gray-500 mb-1">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-[10px] font-bold text-gray-400">Rp</span>
                  <span className="text-[32px] font-black text-emerald-950 tracking-tight">{pkg.price}</span>
                  <span className="text-[10px] text-gray-400">{pkg.period}</span>
                </div>

                <div className="space-y-2.5 mb-6">
                  {pkg.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className={`w-4 h-4 ${pkg.popular ? "text-emerald-600" : "text-gray-400"}`} />
                      <span className="text-xs text-gray-600">{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="#kontak"
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all inline-flex items-center justify-center gap-2 ${
                    pkg.popular
                      ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  Pilih Paket
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
              Harga terjangkau untuk semua kalangan sekolah. Mulai dari Rp499rb/tahun! 
              Garansi 30 hari uang kembali jika tidak sesuai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}