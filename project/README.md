# Frontend Portal EXP

Portal manajemen akun berbasis web yang dibangun dengan Next.js 15, TypeScript, dan Tailwind CSS. Aplikasi ini menyediakan antarmuka modern untuk mengelola akun pengguna, produk, marketplace, dan berbagai fitur lainnya.

## 📋 Daftar Isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Struktur Folder](#struktur-folder)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Build & Deploy](#build--deploy)
- [Halaman & Rute](#halaman--rute)

## ✨ Fitur

- 🔐 **Autentikasi** - Login dan Sign Up
- 👤 **Manajemen Akun** - Kelola informasi akun pengguna
- 🏢 **Manajemen Perusahaan** - Informasi dan pengaturan perusahaan
- 📦 **Manajemen Produk** - Kelola produk dan layanan
- 🛒 **Marketplace** - Browse dan detail aplikasi marketplace
- 🔒 **Keamanan** - Pengaturan keamanan akun
- 💬 **Support Center** - Pusat bantuan dan dukungan
- 🎨 **UI Modern** - Menggunakan shadcn/ui components
- 📱 **Responsive Design** - Tampilan optimal di semua perangkat

## 🛠 Teknologi

### Framework & Library Utama
- **Next.js 15.0.3** - React framework dengan App Router
- **React 18.3.1** - Library UI
- **TypeScript 5.6.0** - Type safety
- **Tailwind CSS 3.4.14** - Utility-first CSS framework

### UI Components & Styling
- **shadcn/ui** - Component library berbasis Radix UI
- **Radix UI** - Unstyled, accessible components
- **Lucide React** - Icon library
- **class-variance-authority** - Variant management
- **tailwindcss-animate** - Animation utilities

### Form & Validation
- **React Hook Form 7.53.0** - Form management
- **Zod 3.23.8** - Schema validation
- **@hookform/resolvers** - Form validation resolvers

### Backend & Database
- **Supabase 2.58.0** - Backend as a Service (BaaS)

### Utilities
- **date-fns** - Date manipulation
- **next-themes** - Theme management
- **cmdk** - Command menu
- **recharts** - Charting library
- **embla-carousel-react** - Carousel component
- **sonner** - Toast notifications

## 📁 Struktur Folder

```
project/
├── app/                          # Next.js App Router
│   ├── akun-anda/               # Halaman manajemen akun
│   ├── auth/                    # Autentikasi
│   │   ├── login/              # Halaman login
│   │   └── signup/             # Halaman registrasi
│   ├── keamanan/               # Pengaturan keamanan
│   ├── marketplace/            # Marketplace
│   │   ├── [appName]/         # Detail aplikasi (dynamic route)
│   │   └── page.tsx           # Daftar aplikasi
│   ├── perusahaan/            # Manajemen perusahaan
│   ├── produk/                # Manajemen produk
│   ├── support-center/        # Pusat bantuan
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Homepage (redirect ke /produk)
│
├── components/                 # React components
│   ├── ui/                    # shadcn/ui components (47 components)
│   ├── AppDetailContent.tsx   # Component detail aplikasi
│   ├── Header.tsx             # Header component
│   └── Sidebar.tsx            # Sidebar navigation
│
├── hooks/                     # Custom React hooks
│
├── lib/                       # Utility functions
│
├── out/                       # Build output (static export)
│
├── .env                       # Environment variables (gitignored)
├── components.json            # shadcn/ui configuration
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # Dokumentasi ini
```

## 🚀 Instalasi

### Prasyarat
- Node.js 18.x atau lebih tinggi
- npm atau yarn

### Langkah Instalasi

1. Clone repository:
```bash
git clone https://github.com/Putra-black-horse/Frontend-Portal-EXP.git
cd Frontend-Portal-EXP
```

2. Install dependencies:
```bash
npm install
# atau
yarn install
```

## ⚙️ Konfigurasi

### Environment Variables

Buat file `.env` di root project dengan konfigurasi berikut:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Tambahkan environment variables lainnya sesuai kebutuhan
```

**Catatan:** File `.env` sudah di-gitignore untuk keamanan. Jangan commit file ini ke repository.

### Next.js Configuration

File `next.config.js` sudah dikonfigurasi untuk:
- **Static Export** (`output: 'export'`) - Build sebagai static HTML
- **ESLint** - Ignore errors during builds
- **Images** - Unoptimized untuk static export

### Tailwind CSS

Konfigurasi Tailwind tersedia di `tailwind.config.ts` dengan:
- Custom color scheme
- Animation plugins
- Responsive breakpoints

### shadcn/ui

Konfigurasi components di `components.json`:
- Style: default
- Base color: neutral
- CSS variables: enabled
- Path aliases configured

## 🏃 Menjalankan Aplikasi

### Development Mode

```bash
npm run dev
# atau
yarn dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### Type Checking

```bash
npm run typecheck
# atau
yarn typecheck
```

### Linting

```bash
npm run lint
# atau
yarn lint
```

## 📦 Build & Deploy

### Build untuk Production

```bash
npm run build
# atau
yarn build
```

Output static files akan tersimpan di folder `out/`

### Start Production Server

```bash
npm run start
# atau
yarn start
```

### Deploy

Karena menggunakan static export, Anda dapat deploy ke:
- **Vercel** - Recommended untuk Next.js
- **Netlify** - Static hosting
- **GitHub Pages** - Free static hosting
- **AWS S3** - Cloud storage
- Server web lainnya yang mendukung static files

## 🗺 Halaman & Rute

| Rute | Deskripsi |
|------|-----------|
| `/` | Homepage (redirect ke `/produk`) |
| `/auth/login` | Halaman login |
| `/auth/signup` | Halaman registrasi |
| `/produk` | Manajemen produk |
| `/akun-anda` | Pengaturan akun pengguna |
| `/perusahaan` | Informasi perusahaan |
| `/marketplace` | Daftar aplikasi marketplace |
| `/marketplace/[appName]` | Detail aplikasi (dynamic) |
| `/keamanan` | Pengaturan keamanan |
| `/support-center` | Pusat bantuan |

## 📝 Catatan Pengembangan

### Fonts
Aplikasi menggunakan Google Fonts:
- **Poppins** (300, 400, 500, 600, 700)
- **Roboto** (300, 400, 500, 700)

### Styling
- Menggunakan CSS Variables untuk theming
- Tailwind utility classes
- Custom animations via tailwindcss-animate

### Components
47 UI components dari shadcn/ui tersedia di folder `components/ui/`

## 🤝 Kontribusi

Silakan buat pull request atau issue untuk kontribusi dan bug reports.

## 📄 License

Private project - All rights reserved

---

**Dibuat dengan ❤️ menggunakan Next.js dan TypeScript**
