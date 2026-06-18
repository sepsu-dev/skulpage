"use client";

import Link from "next/link";
import { ArrowRight, Play, Shield, Sparkles, School } from "lucide-react";

const jenjangList = [
  { label: "PAUD", color: "bg-orange-500", textColor: "text-orange-600", bg: "bg-orange-50" },
  { label: "TK", color: "bg-orange-500", textColor: "text-orange-600", bg: "bg-orange-50" },
  { label: "SD", color: "bg-blue-500", textColor: "text-blue-600", bg: "bg-blue-50" },
  { label: "SMP", color: "bg-purple-500", textColor: "text-purple-600", bg: "bg-purple-50" },
  { label: "MTS", color: "bg-violet-600", textColor: "text-violet-600", bg: "bg-violet-50" },
  { label: "SMA", color: "bg-emerald-500", textColor: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "MA", color: "bg-teal-500", textColor: "text-teal-600", bg: "bg-teal-50" },
  { label: "SLB", color: "bg-rose-500", textColor: "text-rose-600", bg: "bg-rose-50" },
];

export function Hero() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e6f7ec_1px,transparent_1px),linear-gradient(to_bottom,#e6f7ec_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* Decorative Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-200/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 mb-8">
            <School className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-700">
              Penyedia Website Sekolah No.1 di Indonesia
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[42px] md:text-[64px] font-black tracking-[-0.04em] mb-6 text-emerald-950 leading-[1.05] font-heading">
            Website Profesional untuk{" "}
            <span className="text-emerald-600">Semua Jenjang</span>{" "}
            Pendidikan
          </h1>

          <p className="text-[17px] text-gray-500 font-medium mb-8 max-w-2xl mx-auto leading-relaxed">
            Dari PAUD/TK hingga SMA/SMK, MA, MTS, dan SLB — kami hadirkan solusi website 
            sekolah modern yang mudah dikelola, tampil memukau, dan sesuai identitas institusi Anda.
          </p>

          {/* Jenjang Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {jenjangList.map((j) => (
              <div key={j.label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${j.bg} border border-current/10`}>
                <div className={`w-2 h-2 rounded-full ${j.color}`} />
                <span className={`text-xs font-bold ${j.textColor}`}>{j.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#template"
              className="px-8 py-4 rounded-xl bg-emerald-600 text-white font-bold text-[15px] hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 inline-flex items-center gap-3"
            >
              Lihat Template
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#demo"
              className="px-8 py-4 rounded-xl border-2 border-emerald-200 text-emerald-700 font-bold text-[15px] hover:bg-emerald-50 transition-all inline-flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Demo Langsung
            </Link>
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-gray-400 mt-10">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              Domain .sch.id
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              Template Modern
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              Hosting Cloud
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              Bisa Custom
            </div>
          </div>
        </div>

        {/* Preview Cards - Show different school levels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { level: "PAUD Melati", type: "PAUD", color: "bg-orange-500", desc: "Ceria & interaktif", students: 60 },
            { level: "SD Negeri 1", type: "SD", color: "bg-blue-500", desc: "Informasi akademik", students: 340 },
            { level: "MTS Al-hidayah", type: "MTS", color: "bg-violet-600", desc: "Portal PPDB online", students: 420 },
            { level: "SMA Prestasi", type: "SMA", color: "bg-emerald-500", desc: "E-learning & alumni", students: 780 },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-emerald-100/60 p-5 hover:shadow-lg hover:border-emerald-200 transition-all group cursor-pointer">
              <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center text-white text-xs font-black mb-3`}>
                {item.type}
              </div>
              <h3 className="font-bold text-emerald-900 text-sm mb-1">{item.level}</h3>
              <p className="text-xs text-gray-400 mb-3">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-600">{item.students} siswa</span>
                <span className="text-[10px] font-bold text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  Preview →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}