"use client";

import { HelpCircle, School } from "lucide-react";

const faqs = [
  {
    q: "Apakah Skul.page melayani semua jenjang pendidikan?",
    a: "Ya! Kami melayani TK/PAUD, SD/MI, SMP/MTS, dan SMA/SMK/MA. Setiap jenjang memiliki template dan fitur yang disesuaikan dengan kebutuhannya masing-masing.",
  },
  {
    q: "Berapa lama proses pembuatan website sekolah?",
    a: "Estimasi pengerjaan 7-14 hari kerja untuk Paket Dasar, dan 14-21 hari untuk Paket Pro. Tergantung kompleksitas dan kesiapan konten dari sekolah.",
  },
  {
    q: "Apakah domain .sch.id gratis?",
    a: "Ya, untuk Paket Pro dan Enterprise, domain .sch.id gratis untuk 1 tahun pertama. Perpanjangan tahun berikutnya dikenakan biaya sesuai ketentuan PANDI.",
  },
  {
    q: "Bisakah saya customize template yang sudah ada?",
    a: "Tentu! Semua template bisa di-custom sesuai keinginan. Mulai dari warna, logo, tata letak, hingga fitur tambahan. Kami akan sesuaikan dengan identitas sekolah Anda.",
  },
  {
    q: "Apakah ada pelatihan untuk admin sekolah?",
    a: "Setiap paket termasuk sesi pelatihan dasar untuk operator website. Untuk Paket Enterprise, kami berikan pelatihan lengkap untuk tim IT sekolah.",
  },
  {
    q: "Bagaimana dengan biaya hosting dan maintenance?",
    a: "Biaya hosting sudah termasuk dalam paket tahunan. Kami juga menyediakan layanan maintenance terpisah jika diperlukan, termasuk update konten dan backup rutin.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left */}
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold mb-6 uppercase tracking-[0.15em]">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </span>
            <h2 className="text-[32px] md:text-[40px] font-black tracking-[-0.03em] text-emerald-950 font-heading leading-[1.1] mb-4">
              Pertanyaan{" "}
              <span className="text-emerald-600">Umum</span>
            </h2>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">
              Temukan jawaban atas pertanyaan yang sering diajukan tentang layanan 
              website sekolah dari Skul.page.
            </p>
          </div>

          {/* Right */}
          <div className="flex-1 space-y-3">
            {faqs.map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white border border-emerald-100/60 hover:border-emerald-200 hover:shadow-sm transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-900 text-sm mb-2.5">{item.q}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}