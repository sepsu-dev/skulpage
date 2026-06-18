"use client";

import Image from "next/image";
import Link from "next/link";

interface SiteHeaderProps {
  name: string;
  showMenu?: boolean;
}

export function SiteHeader({ name, showMenu = true }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100/60 bg-white/90 backdrop-blur-xl">
      <div className="container max-w-6xl mx-auto px-6 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9">
            <Image
              src="/logo-school.svg"
              alt="Skul.page Logo"
              width={36}
              height={36}
              className="group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className="text-xl font-black tracking-tight text-emerald-900">
            skul<span className="text-emerald-600">.page</span>
          </span>
        </Link>

        {showMenu && (
          <>
            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#layanan" className="text-[13px] font-bold text-gray-500 hover:text-emerald-700 transition-colors">
                Layanan
              </Link>
              <Link href="#template" className="text-[13px] font-bold text-gray-500 hover:text-emerald-700 transition-colors">
                Template
              </Link>
              <Link href="#harga" className="text-[13px] font-bold text-gray-500 hover:text-emerald-700 transition-colors">
                Harga
              </Link>
              <Link href="#faq" className="text-[13px] font-bold text-gray-500 hover:text-emerald-700 transition-colors">
                FAQ
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link
                href="#demo"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg border-2 border-emerald-600 text-emerald-700 font-bold text-[13px] hover:bg-emerald-50 transition-all"
              >
                Demo
              </Link>
              <Link
                href="#kontak"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-[13px] hover:bg-emerald-700 transition-all shadow-sm hover:shadow-md active:scale-95"
              >
                Konsultasi Gratis
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}