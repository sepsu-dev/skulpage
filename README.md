# Skul.page — Website Sekolah Profesional

Penyedia layanan website sekolah profesional untuk semua jenjang pendidikan di Indonesia.

**Jenjang yang didukung:**
- PAUD
- TK
- SD / MI
- SMP / MTS
- SMA / SMK / MA
- SLB

## Fitur Utama

- Template modern eksklusif per jenjang
- Domain .sch.id resmi
- Hosting cloud stabil
- PPDB Online
- Portal alumni
- E-learning module
- Manajemen konten mudah
- Bisa custom sesuai kebutuhan

## Tech Stack

- **Framework:** Next.js 16 (Turbopack)
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Font:** Plus Jakarta Sans, Outfit, Bricolage Grotesque
- **Icons:** Lucide React

## Memulai

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build production
npm run build

# Jalankan production server
npm start
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

## Paket Harga

| Paket | Harga | Fitur Unggulan |
|-------|-------|----------------|
| **Hemat** | Rp 499.000/thn | Template + domain .sch.id + hosting 1GB |
| **Standar** | Rp 999.000/thn | + PPDB Online + portal alumni + hosting 5GB |
| **Lengkap** | Rp 1.999.000/thn | Full custom + e-learning + SIAKAD + pelatihan |

## Struktur Proyek

```
src/
├── app/
│   ├── (landing)/       # Halaman utama (landing page)
│   ├── dashboard/       # Dashboard admin
│   ├── login/           # Halaman login
│   └── register/        # Halaman registrasi
├── components/
│   ├── landing/         # Komponen landing page
│   ├── dashboard/       # Komponen dashboard
│   └── ui/              # Komponen UI (shadcn)
├── hooks/
├── lib/
└── utils.ts
```

## Lisensi

Hak cipta © 2025 Skul.page. All rights reserved.