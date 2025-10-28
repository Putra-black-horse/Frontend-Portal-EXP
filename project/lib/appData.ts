export const appData: Record<string, any> = {
  'google-workspace': {
    name: 'Advance recruitment by Talentics',
    category: 'Data management',
    tagline: 'Sinkronisasi data, dan berbagai lainnya dengan Talentics',
    description: 'Advance Recruitment dari Mekari Talenta memungkinkan perusahaan Anda melakukan proses rekrutasi dari awal hingga akhir secara otomatis.',
    logo: '📧',
    bgColor: 'bg-amber-100',
    rating: 4.8,
    reviews: 127,
    installations: '10,000+',
    screenshots: [
      { id: 1, url: '/screenshot1.png', alt: 'Dashboard view' },
      { id: 2, url: '/screenshot2.png', alt: 'Integration settings' },
      { id: 3, url: '/screenshot3.png', alt: 'Reports' }
    ],
    features: [
      'Sinkronisasi email dan kalender otomatis',
      'Integrasi dokumen real-time',
      'Notifikasi instant untuk perubahan penting',
      'Backup data otomatis',
      'Multi-user support dengan role management'
    ],
    requirements: [
      'Akun Google Workspace aktif',
      'Minimal paket Business Standard',
      'Admin access untuk konfigurasi'
    ],
    overview: {
      description: 'Advance Recruitment dari Mekari Talenta memungkinkan perusahaan Anda melakukan proses rekrutasi dari awal hingga akhir secara otomatis. Dengan fitur ATS (Applicant Tracking System) yang lengkap, Anda dapat mengelola kandidat, menjadwalkan interview, dan melakukan assessment dengan mudah.',
      highlights: [
        'Otomasi penuh proses rekrutmen',
        'ATS terintegrasi dengan HRIS',
        'Multi-channel job posting',
        'AI-powered candidate matching'
      ]
    },
    usage: [
      {
        step: 1,
        title: 'Hubungkan Akun',
        description: 'Klik tombol "Hubungkan dengan Talentics" dan masuk dengan akun Google Workspace Anda.'
      },
      {
        step: 2,
        title: 'Atur Izin',
        description: 'Berikan izin yang diperlukan untuk sinkronisasi data antara Mekari dan Google Workspace.'
      },
      {
        step: 3,
        title: 'Konfigurasi Sinkronisasi',
        description: 'Pilih data apa saja yang ingin Anda sinkronkan dan atur frekuensi sinkronisasi.'
      },
      {
        step: 4,
        title: 'Mulai Gunakan',
        description: 'Selesai! Data Anda akan otomatis tersinkronisasi sesuai pengaturan yang telah dibuat.'
      }
    ],
    additionalInfo: {
      publisher: 'Talentics',
      lastUpdate: '15 Oktober 2025',
      version: '2.4.1',
      support: 'support@talentics.com',
      website: 'https://talentics.com'
    }
  }
};

export const getDefaultAppData = (appName: string) => ({
  name: appName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
  category: 'Produktivitas',
  tagline: 'Integrasikan aplikasi Anda dengan Mekari',
  description: 'Aplikasi ini memungkinkan Anda untuk mengintegrasikan data dan alur kerja dengan sistem Mekari.',
  logo: '⚡',
  bgColor: 'bg-blue-100',
  rating: 4.5,
  reviews: 50,
  installations: '1,000+',
  screenshots: [
    { id: 1, url: '/screenshot1.png', alt: 'Dashboard view' },
    { id: 2, url: '/screenshot2.png', alt: 'Integration settings' }
  ],
  features: [
    'Sinkronisasi data otomatis',
    'Integrasi real-time',
    'Dashboard analytics',
    'Notifikasi penting'
  ],
  requirements: [
    'Akun aktif di aplikasi',
    'Akses admin untuk konfigurasi'
  ],
  overview: {
    description: 'Aplikasi ini menyediakan integrasi seamless dengan Mekari untuk meningkatkan produktivitas dan efisiensi kerja Anda.',
    highlights: [
      'Setup mudah dan cepat',
      'Integrasi penuh dengan Mekari',
      'Support 24/7'
    ]
  },
  usage: [
    {
      step: 1,
      title: 'Hubungkan Akun',
      description: 'Klik tombol hubungkan dan login dengan akun Anda.'
    },
    {
      step: 2,
      title: 'Atur Preferensi',
      description: 'Konfigurasi pengaturan sesuai kebutuhan Anda.'
    },
    {
      step: 3,
      title: 'Mulai Gunakan',
      description: 'Aplikasi siap digunakan dan terintegrasi dengan Mekari.'
    }
  ],
  additionalInfo: {
    publisher: 'Partner App',
    lastUpdate: '20 Oktober 2025',
    version: '1.0.0',
    support: 'support@app.com',
    website: 'https://app.com'
  }
});
