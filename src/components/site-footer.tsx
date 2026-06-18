import Image from "next/image";
import Link from "next/link";

interface SiteFooterProps {
  author: string;
}

export function SiteFooter({ author }: SiteFooterProps) {
  return (
    <footer className="py-12 bg-emerald-950 text-emerald-100">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image src="/logo-school.svg" alt="Skul.page" width={32} height={32} />
              <span className="text-xl font-black tracking-tight text-white">
                skul<span className="text-emerald-400">.page</span>
              </span>
            </Link>
            <p className="text-sm text-emerald-300/70 max-w-xs leading-relaxed">
              Penyedia layanan website sekolah profesional untuk TK, SD, SMP, dan SMA. 
              Wujudkan sekolah digital impian Anda dengan template modern yang bisa dikustom.
            </p>
          </div>

          {/* Jenjang */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-4">Jenjang</h4>
            <ul className="space-y-2.5">
              {[
                { label: "PAUD", href: "#template" },
                { label: "TK", href: "#template" },
                { label: "SD / MI", href: "#template" },
                { label: "SMP / MTS", href: "#template" },
                { label: "SMA / SMK / MA", href: "#template" },
                { label: "SLB", href: "#template" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-emerald-300/60 hover:text-emerald-300 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Layanan", href: "#layanan" },
                { label: "Template", href: "#template" },
                { label: "Harga", href: "#harga" },
                { label: "FAQ", href: "#faq" },
                { label: "Kontak", href: "#kontak" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-emerald-300/60 hover:text-emerald-300 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-800/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-emerald-300/40">
            © {new Date().getFullYear()} {author}. All rights reserved.
          </p>
          <p className="text-xs text-emerald-300/30">
            Membangun generasi digital sekolah Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}