'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Info, Wallet, BookOpen, Users, Globe, BarChart3, Sparkles, Award, Target, Zap, Megaphone, UserCircle, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

const yourProducts = [
  {
    name: 'Finance',
    description: 'Kelola keuangan bisnis Anda dengan mudah.',
    icon: Wallet,
    buttonText: 'Masuk ke Finance',
  },
  {
    name: 'Logbook',
    description: 'Catat dan lacak aktivitas operasional.',
    icon: BookOpen,
    buttonText: 'Masuk ke Logbook',
  },
  {
    name: 'HR',
    description: 'Manajemen sumber daya manusia yang terintegrasi.',
    icon: Users,
    buttonText: 'Masuk ke HR',
  },
  {
    name: 'Richspot',
    description: 'Solusi POS modern untuk bisnis retail Anda.',
    icon: TrendingUp,
    buttonText: 'Masuk ke Richspot',
  },
  {
    name: 'CRM',
    description: 'Kelola hubungan pelanggan dengan lebih efektif.',
    icon: UserCircle,
    buttonText: 'Masuk ke CRM',
  },
  {
    name: 'Marketing',
    description: 'Tingkatkan jangkauan brand Anda dengan mudah.',
    icon: Megaphone,
    buttonText: 'Masuk ke Marketing',
  },
];

const otherProducts = [
  {
    name: 'Produk Kolaborasi',
    description: 'Platform untuk kerja tim yang lancar.',
    icon: Users,
    buttonText: 'Pelajari Lebih Lanjut',
  },
  {
    name: 'Produk CRM',
    description: 'Kelola hubungan pelanggan dengan lebih baik.',
    icon: Globe,
    buttonText: 'Pelajari Lebih Lanjut',
  },
  {
    name: 'Produk Analitik',
    description: 'Analisis data mendalam untuk bisnis Anda.',
    icon: BarChart3,
    buttonText: 'Pelajari Lebih Lanjut',
  },
];

export default function ProdukPage() {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleProductClick = () => {
    router.push('/auth/signup');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Produk" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 shadow-2xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTItMnYyaDJ2LTJoLTJ6bTQgMHYyaDJ2LTJoLTJ6bTQgMHYyaDJ2LTJoLTJ6bTQgMHYyaDJ2LTJoLTJ6bTQgMHYyaDJ2LTJoLTJ6bTIgMnYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>

              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

              <div className="relative px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-12 lg:py-16">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
                  <div className="flex-1 space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      <span className="text-white text-sm font-medium">Komitmen Terbaik Kami</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                      Dedikasi Kami Adalah<br />
                      <span className="bg-gradient-to-r from-yellow-300 to-yellow-100 bg-clip-text text-transparent">
                        Kepuasan Anda
                      </span>
                    </h2>

                    <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
                      Kami berkomitmen memberikan layanan terbaik dengan solusi inovatif yang disesuaikan dengan kebutuhan bisnis Anda.
                    </p>

                    <div className="flex flex-wrap gap-4 md:gap-6 pt-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                          <Award className="w-6 h-6 text-yellow-300" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">Kualitas Terjamin</p>
                          <p className="text-blue-200 text-sm">Standar premium</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                          <Target className="w-6 h-6 text-yellow-300" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">Fokus Pada Hasil</p>
                          <p className="text-blue-200 text-sm">Solusi efektif</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                          <Zap className="w-6 h-6 text-yellow-300" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">Inovasi Berkelanjutan</p>
                          <p className="text-blue-200 text-sm">Teknologi terkini</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative hidden lg:block">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>

                    <div className="relative grid grid-cols-2 gap-4">
                      <div className="group relative w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:rotate-6 cursor-pointer">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-3xl"></div>
                        <div className="relative h-full flex items-center justify-center">
                          <Users className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                          <Sparkles className="w-4 h-4 text-blue-900" />
                        </div>
                      </div>

                      <div className="group relative w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-rotate-6 cursor-pointer mt-8">
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-3xl"></div>
                        <div className="relative h-full flex items-center justify-center">
                          <Target className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="absolute -top-2 -left-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                          <Zap className="w-4 h-4 text-blue-900" />
                        </div>
                      </div>

                      <div className="group relative w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:-rotate-6 cursor-pointer -mt-4">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-300/20 to-transparent rounded-3xl"></div>
                        <div className="relative h-full flex items-center justify-center">
                          <Award className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                          <Award className="w-4 h-4 text-blue-900" />
                        </div>
                      </div>

                      <div className="group relative w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 hover:rotate-6 cursor-pointer mt-4">
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-3xl"></div>
                        <div className="relative h-full flex items-center justify-center">
                          <Sparkles className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                          <Users className="w-4 h-4 text-blue-900" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Produk Anda</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {yourProducts.map((product, index) => (
                  <Card
                    key={product.name}
                    className="group relative bg-white border border-gray-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <CardHeader className="space-y-4 relative z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                        <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                          <product.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                          {product.name}
                        </CardTitle>
                        <CardDescription className="text-gray-600 text-sm leading-relaxed">
                          {product.description}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 relative z-10">
                      <Button
                        onClick={handleProductClick}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]"
                      >
                        {product.buttonText}
                      </Button>
                    </CardContent>

                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Coba Produk Lainnya</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {otherProducts.map((product) => (
                  <Card
                    key={product.name}
                    className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <CardHeader className="space-y-4 relative z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gray-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                        <div className="relative w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 border border-gray-200">
                          <product.icon className="w-8 h-8 text-gray-700 group-hover:text-gray-900 transition-colors duration-300" />
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                          {product.name}
                        </CardTitle>
                        <CardDescription className="text-gray-600 text-sm leading-relaxed">
                          {product.description}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 relative z-10">
                      <Button
                        variant="outline"
                        className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 group-hover:scale-[1.02] shadow-sm hover:shadow-md"
                      >
                        {product.buttonText}
                      </Button>
                    </CardContent>

                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-gray-200/20 to-transparent rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-500" />
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
