'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Rocket, User, Receipt, PuzzleIcon, Wrench, HelpCircle, MessageSquare, Mail, Phone } from 'lucide-react';

const helpCategories = [
  {
    icon: Rocket,
    title: 'Memulai',
    description: 'Panduan untuk memulai dengan akun Anda.',
  },
  {
    icon: User,
    title: 'Pengaturan Akun & Profil',
    description: 'Kelola detail akun dan preferensi Anda.',
  },
  {
    icon: Receipt,
    title: 'Penagihan & Langganan',
    description: 'Pertanyaan seputar pembayaran.',
  },
  {
    icon: PuzzleIcon,
    title: 'Fitur Produk',
    description: 'Pelajari lebih lanjut tentang fitur kami.',
  },
  {
    icon: Wrench,
    title: 'Penyelesaian Masalah',
    description: 'Solusi untuk masalah umum.',
  },
  {
    icon: HelpCircle,
    title: 'FAQ',
    description: 'Temukan jawaban cepat di sini.',
  },
];

const contactMethods = [
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Dapatkan bantuan instan dari tim kami.',
    action: 'Mulai Chat',
    status: 'Online',
    statusColor: 'text-green-600',
  },
  {
    icon: Mail,
    title: 'Dukungan Email',
    description: 'Kami akan membalas dalam 24 jam.',
    action: 'Kirim Email',
    contact: 'support@example.com',
  },
  {
    icon: Phone,
    title: 'Dukungan Telepon',
    description: 'Hubungi kami langsung untuk bantuan.',
    action: 'Tampilkan Nomor',
    contact: 'Sen-Jum, 09:00 - 17:00',
  },
];

export default function SupportCenterPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Support Center" userName="John Doe" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                Selamat Datang di Pusat Dukungan
              </h2>
              <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
                Apa yang bisa kami bantu hari ini?
              </p>
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Cari artikel, panduan, dan lainnya..."
                  className="pl-12 py-6 text-base"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
              {helpCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={category.title}
                    className="group relative bg-white border border-gray-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <CardHeader className="space-y-4 relative z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                        <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                          {category.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 text-sm leading-relaxed">
                          {category.description}
                        </CardDescription>
                      </div>
                    </CardHeader>

                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                  </Card>
                );
              })}
            </div>

            <div className="mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-3">
                Tidak menemukan jawaban?
              </h3>
              <p className="text-center text-gray-600 mb-6 md:mb-8">
                Tim dukungan kami siap membantu Anda. Pilih salah satu opsi di bawah ini untuk menghubungi kami.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  const isLiveChat = method.title === 'Live Chat';
                  return (
                    <Card
                      key={method.title}
                      className={`group relative text-center overflow-hidden transition-all duration-300 cursor-pointer ${
                        isLiveChat
                          ? 'border-2 border-blue-500 hover:border-blue-600 hover:shadow-2xl'
                          : 'border border-gray-200 hover:border-blue-300 hover:shadow-xl'
                      }`}
                    >
                      <div className={`absolute inset-0 transition-opacity duration-300 ${
                        isLiveChat
                          ? 'bg-gradient-to-br from-blue-50 via-white to-blue-100 opacity-50 group-hover:opacity-100'
                          : 'bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-0 group-hover:opacity-100'
                      }`} />

                      <CardHeader className="relative z-10">
                        <div className="relative mx-auto mb-4">
                          <div className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${
                            isLiveChat ? 'bg-blue-500' : 'bg-gray-400'
                          }`} />
                          <div className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 ${
                            isLiveChat
                              ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                              : 'bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300'
                          }`}>
                            <Icon className={`w-8 h-8 ${isLiveChat ? 'text-white' : 'text-gray-700'}`} />
                          </div>
                          {method.status && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white animate-pulse shadow-md">
                              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75" />
                            </div>
                          )}
                        </div>
                        <CardTitle className={`text-xl mb-2 transition-colors duration-300 ${
                          isLiveChat ? 'text-blue-700 group-hover:text-blue-800' : 'text-gray-900 group-hover:text-blue-600'
                        }`}>
                          {method.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                          {method.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="relative z-10">
                        <Button
                          className={`w-full transition-all duration-300 group-hover:scale-[1.02] shadow-md hover:shadow-xl ${
                            isLiveChat
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-900 hover:text-white hover:border-gray-900'
                          }`}
                        >
                          {method.action}
                        </Button>
                        {method.status && (
                          <div className="flex items-center justify-center gap-2 mt-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <p className={`text-sm font-medium ${method.statusColor}`}>{method.status}</p>
                          </div>
                        )}
                        {method.contact && (
                          <p className="text-sm text-gray-500 mt-3 font-medium">{method.contact}</p>
                        )}
                      </CardContent>

                      <div className={`absolute bottom-0 left-0 w-32 h-32 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-500 ${
                        isLiveChat ? 'bg-gradient-to-tr from-blue-400/20 to-transparent' : 'bg-gradient-to-tr from-gray-200/20 to-transparent'
                      }`} />
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
