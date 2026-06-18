"use client";

import Link from "next/link";
import { MessageCircle, ArrowRight, School } from "lucide-react";

export function CTA() {
  return (
    <section id="kontak" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full -ml-48 -mb-48 blur-3xl pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-[11px] font-bold mb-8 uppercase tracking-[0.15em] border border-white/20">
          <School className="w-4 h-4" />
          Mulai Sekarang
        </div>

        <h2 className="text-[32px] md:text-[52px] font-black tracking-[-0.03em] text-white font-heading leading-[1.05] max-w-3xl mx-auto mb-6">
          Siap Bawa Sekolah Anda{" "}
          <span className="text-emerald-200">ke Era Digital?</span>
        </h2>

        <p className="text-lg text-emerald-100/80 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          Jangan biarkan sekolah Anda tertinggal. Dapatkan website profesional dengan 
          template modern yang bisa di-custom sesuai kebutuhan. Konsultasi gratis!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="https://wa.me/6281234567890"
            target="_blank"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-emerald-700 font-bold text-[15px] hover:bg-emerald-50 transition-all shadow-lg shadow-emerald-900/20 hover:-translate-y-0.5 active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            Konsultasi via WhatsApp
          </Link>
          <Link
            href="#template"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-[15px] hover:bg-white/10 transition-all active:scale-95"
          >
            Lihat Template Dulu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {["Gratis Konsultasi", "Garansi 30 Hari", "Tanpa Ribet", "Support 24/7"].map((t) => (
            <div key={t} className="flex items-center gap-2 text-[11px] font-bold text-emerald-200/70 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}