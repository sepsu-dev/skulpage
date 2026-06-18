"use client";

import { School, BookOpen, Users, Settings, ArrowRight, CheckCircle } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Konsultasi Kebutuhan",
    desc: "Kami diskusikan jenjang, visi, dan fitur yang sekolah Anda butuhkan.",
    icon: Users,
  },
  {
    step: "02",
    title: "Pilih & Custom Template",
    desc: "Pilih template sesuai jenjang, lalu kami sesuaikan dengan branding sekolah.",
    icon: School,
  },
  {
    step: "03",
    title: "Pengembangan & Konten",
    desc: "Tim kami mengembangkan website sambil mengisi konten dari sekolah.",
    icon: BookOpen,
  },
  {
    step: "04",
    title: "Launch & Pelatihan",
    desc: "Website live dengan domain .sch.id, lengkap pelatihan untuk admin sekolah.",
    icon: Settings,
  },
];

const whyUs = [
  "Berpengalaman puluhan project website sekolah",
  "Desain eksklusif untuk setiap jenjang pendidikan",
  "Mudah dikelola sendiri tanpa perlu coding",
  "Domain .sch.id resmi & hosting cloud stabil",
  "Support cepat via WhatsApp & telepon",
  "Garansi revisi hingga 100% sesuai keinginan",
];

export function VisualShowcase() {
  return (
    <section id="demo" className="py-24 bg-emerald-50/30 relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left - Process */}
          <div className="flex-1">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold mb-6 uppercase tracking-[0.15em]">
              <School className="w-4 h-4" />
              Cara Kerja
            </span>

            <h2 className="text-[32px] md:text-[40px] font-black tracking-[-0.03em] text-emerald-950 font-heading leading-[1.1] mb-6">
              Mudah, Cepat, dan{" "}
              <span className="text-emerald-600">Profesional</span>
            </h2>

            <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8 max-w-sm">
              Kami memiliki alur kerja yang jelas dan transparan. Dari konsultasi hingga 
              peluncuran website sekolah Anda.
            </p>

            <div className="space-y-6">
              {processSteps.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                      {item.step}
                    </div>
                    {i < processSteps.length - 1 && (
                      <div className="w-0.5 h-8 bg-emerald-200 mt-1" />
                    )}
                  </div>
                  <div className="pt-1.5">
                    <h4 className="font-bold text-emerald-900 text-sm">{item.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Why Us */}
          <div className="flex-1 w-full">
            <div className="bg-white rounded-2xl border border-emerald-100/80 p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-emerald-900 text-base">Kenapa Pilih Skul.page?</h3>
                  <p className="text-xs text-gray-400">Lebih dari sekedar website sekolah</p>
                </div>
              </div>

              <div className="space-y-3.5">
                {whyUs.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-emerald-100">
                {[
                  { label: "Sekolah", value: "50+" },
                  { label: "Template", value: "12" },
                  { label: "Kepuasan", value: "98%" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xl font-black text-emerald-600">{s.value}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}