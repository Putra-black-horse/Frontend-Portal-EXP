'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, SlidersHorizontal, TrendingUp, ArrowRight, Sparkles, Zap, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const categories = [
  { name: 'Semua', active: true },
  { name: 'Akuntansi', active: false },
  { name: 'HRIS', active: false },
  { name: 'CRM', active: false },
  { name: 'Produktivitas', active: false },
  { name: 'Pemasaran', active: false },
];

const applications = [
  {
    name: 'Google Workspace',
    slug: 'google-workspace',
    category: 'Produktivitas',
    product: 'Marketing',
    description: 'Integrasikan email, kalender, dan dokumen ke alur kerja Anda.',
    logo: '📧',
    bgColor: 'bg-amber-100',
  },
  {
    name: 'Slack',
    slug: 'slack',
    category: 'Produktivitas',
    product: 'HR',
    description: 'Dapatkan notifikasi penting langsung di channel Slack Anda.',
    logo: '💬',
    bgColor: 'bg-purple-100',
  },
  {
    name: 'Mailchimp',
    slug: 'mailchimp',
    category: 'Pemasaran',
    product: 'Marketing',
    description: 'Sinkronkan data kontak pelanggan Anda dari Mekari ke Mailchimp.',
    logo: '📬',
    bgColor: 'bg-yellow-100',
  },
  {
    name: 'Xendit',
    slug: 'xendit',
    category: 'Akuntansi',
    product: 'Finance',
    description: 'Rekonsiliasi pembayaran otomatis dari payment gateway.',
    logo: '💳',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'Zapier',
    slug: 'zapier',
    category: 'Produktivitas',
    product: 'Logbook',
    description: 'Hubungkan Mekari dengan ribuan aplikasi lain tanpa coding.',
    logo: '⚡',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'Facebook Leads',
    slug: 'facebook-leads',
    category: 'CRM',
    product: 'CRM',
    description: 'Otomatis tarik data leads dari iklan Facebook ke CRM Anda.',
    logo: '📘',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'QuickBooks',
    slug: 'quickbooks',
    category: 'Akuntansi',
    product: 'Finance',
    description: 'Sinkronisasi otomatis data keuangan dengan QuickBooks.',
    logo: '💰',
    bgColor: 'bg-green-100',
  },
  {
    name: 'HubSpot CRM',
    slug: 'hubspot-crm',
    category: 'CRM',
    product: 'CRM',
    description: 'Integrasikan data pelanggan dengan HubSpot CRM.',
    logo: '🎯',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'BambooHR',
    slug: 'bamboohr',
    category: 'HRIS',
    product: 'HR',
    description: 'Sinkronkan data karyawan dengan sistem HR Anda.',
    logo: '🎋',
    bgColor: 'bg-green-100',
  },
  {
    name: 'Richzspot Analytics',
    slug: 'richzspot-analytics',
    category: 'Produktivitas',
    product: 'Richzspot',
    description: 'Analisis mendalam untuk data bisnis Anda.',
    logo: '📊',
    bgColor: 'bg-indigo-100',
  },
  {
    name: 'Marketing Automation',
    slug: 'marketing-automation',
    category: 'Pemasaran',
    product: 'Marketing',
    description: 'Otomasi kampanye pemasaran digital Anda.',
    logo: '🚀',
    bgColor: 'bg-pink-100',
  },
  {
    name: 'Time Tracker',
    slug: 'time-tracker',
    category: 'Produktivitas',
    product: 'Logbook',
    description: 'Lacak waktu kerja dan produktivitas tim.',
    logo: '⏱️',
    bgColor: 'bg-cyan-100',
  },
];

const productFilters = ['Finance', 'Marketing', 'Logbook', 'Richzspot', 'CRM', 'HR'];
const categoryFilters = ['Semua', 'Akuntansi', 'HRIS', 'CRM', 'Produktivitas', 'Pemasaran'];

export default function MarketplacePage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const totalPages = 8;
  const itemsPerPage = 6;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const toggleProductFilter = (product: string) => {
    setSelectedProducts(prev =>
      prev.includes(product)
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  const toggleCategoryFilter = (category: string) => {
    if (category === 'Semua') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories(prev =>
        prev.includes(category)
          ? prev.filter(c => c !== category)
          : [...prev, category]
      );
    }
  };

  const clearAllFilters = () => {
    setSelectedProducts([]);
    setSelectedCategories([]);
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProduct = selectedProducts.length === 0 || selectedProducts.includes(app.product);
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(app.category);

    return matchesSearch && matchesProduct && matchesCategory;
  });

  const activeFilterCount = selectedProducts.length + selectedCategories.length;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Marketplace" userName="Mekari" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1">
          <div className="px-4 md:px-8 py-6 md:py-8 bg-gray-50">
            <div className="max-w-5xl mx-auto">
              <Card className="relative overflow-hidden border-0 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400"></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

                <CardContent className="relative p-6 md:p-10">
                  <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
                    <div className="text-white max-w-2xl w-full">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                        <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm hover:bg-white/30 transition-colors">
                          Lebih dari 500+ Integrasi
                        </Badge>
                      </div>

                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
                        Perluas Kemampuan<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-200">
                          Mekari Anda
                        </span>
                      </h2>

                      <p className="text-base md:text-lg lg:text-xl text-white/95 mb-6 md:mb-8 leading-relaxed">
                        Temukan dan hubungkan ratusan aplikasi pihak ketiga untuk mengotomatiskan alur kerja Anda.
                      </p>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
                        <Button
                          size="lg"
                          className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 gap-2 group w-full sm:w-auto"
                        >
                          Jelajahi Semua Aplikasi
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button
                          size="lg"
                          className="bg-gray-900 text-white hover:bg-gray-800 border-2 border-white/30 backdrop-blur-sm gap-2 shadow-lg w-full sm:w-auto"
                        >
                          <Zap className="w-4 h-4" />
                          Lihat Tutorial
                        </Button>
                      </div>
                    </div>

                    <div className="hidden lg:block relative">
                      <div className="relative w-64 h-64">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-3xl backdrop-blur-lg border border-white/20 shadow-2xl transform rotate-6 animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-3xl backdrop-blur-lg border border-white/30 shadow-2xl flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-6xl font-bold text-white mb-2">500+</div>
                            <div className="text-white/90 text-lg">Aplikasi Tersedia</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/20">
                    <div className="text-white">
                      <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1">10K+</div>
                      <div className="text-white/80 text-xs md:text-sm">Pengguna Aktif</div>
                    </div>
                    <div className="text-white">
                      <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1">99.9%</div>
                      <div className="text-white/80 text-xs md:text-sm">Uptime</div>
                    </div>
                    <div className="text-white">
                      <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1">24/7</div>
                      <div className="text-white/80 text-xs md:text-sm">Support</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="px-4 md:px-8 pb-6 md:pb-8">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Cari nama aplikasi..."
                    className="pl-10 bg-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="gap-2 relative">
                      <SlidersHorizontal className="w-4 h-4" />
                      Filter
                      {activeFilterCount > 0 && (
                        <Badge className="ml-1 bg-blue-600 text-white h-5 min-w-5 flex items-center justify-center p-1">
                          {activeFilterCount}
                        </Badge>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80" align="end">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">Filter Aplikasi</h4>
                        {activeFilterCount > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearAllFilters}
                            className="h-8 text-xs"
                          >
                            Hapus Semua
                          </Button>
                        )}
                      </div>

                      <Separator />

                      <div>
                        <h5 className="font-medium text-sm mb-3">Produk</h5>
                        <div className="space-y-2">
                          {productFilters.map((product) => (
                            <div key={product} className="flex items-center space-x-2">
                              <Checkbox
                                id={`product-${product}`}
                                checked={selectedProducts.includes(product)}
                                onCheckedChange={() => toggleProductFilter(product)}
                              />
                              <Label
                                htmlFor={`product-${product}`}
                                className="text-sm font-normal cursor-pointer"
                              >
                                {product}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h5 className="font-medium text-sm mb-3">Kategori</h5>
                        <div className="space-y-2">
                          {categoryFilters.filter(c => c !== 'Semua').map((category) => (
                            <div key={category} className="flex items-center space-x-2">
                              <Checkbox
                                id={`category-${category}`}
                                checked={selectedCategories.includes(category)}
                                onCheckedChange={() => toggleCategoryFilter(category)}
                              />
                              <Label
                                htmlFor={`category-${category}`}
                                className="text-sm font-normal cursor-pointer"
                              >
                                {category}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <Button variant="outline" className="gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Populer
                </Button>
              </div>

              {(selectedProducts.length > 0 || selectedCategories.length > 0) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-sm text-gray-600 font-medium py-1">Filter aktif:</span>
                  {selectedProducts.map((product) => (
                    <Badge key={product} variant="secondary" className="gap-1 pr-1">
                      {product}
                      <button
                        onClick={() => toggleProductFilter(product)}
                        className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {selectedCategories.map((category) => (
                    <Badge key={category} variant="outline" className="gap-1 pr-1">
                      {category}
                      <button
                        onClick={() => toggleCategoryFilter(category)}
                        className="ml-1 hover:bg-gray-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
                {categoryFilters.map((category) => (
                  <Button
                    key={category}
                    variant={(category === 'Semua' && selectedCategories.length === 0) || selectedCategories.includes(category) ? 'default' : 'outline'}
                    size="sm"
                    className={(category === 'Semua' && selectedCategories.length === 0) || selectedCategories.includes(category) ? 'bg-blue-600 hover:bg-blue-700' : ''}
                    onClick={() => toggleCategoryFilter(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {filteredApplications.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada aplikasi ditemukan</h3>
                  <p className="text-gray-600 mb-4">Coba ubah filter atau kata kunci pencarian Anda</p>
                  {activeFilterCount > 0 && (
                    <Button onClick={clearAllFilters} variant="outline">
                      Hapus Semua Filter
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filteredApplications.map((app) => (
                  <Card key={app.name} className="border-gray-200 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-14 h-14 ${app.bgColor} rounded-lg flex items-center justify-center text-2xl`}>
                          {app.logo}
                        </div>
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                          {app.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{app.name}</CardTitle>
                      <CardDescription className="text-gray-600">
                        {app.description}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-white" />
                          <div className="w-6 h-6 rounded-full bg-teal-500 border-2 border-white" />
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/marketplace/${app.slug}`)}
                      >
                        Lihat Detail
                      </Button>
                    </CardFooter>
                  </Card>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2 mt-6 md:mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant={currentPage === 1 ? 'default' : 'outline'}
                  size="sm"
                  className={currentPage === 1 ? 'bg-blue-600' : ''}
                  onClick={() => handlePageChange(1)}
                >
                  1
                </Button>
                <Button
                  variant={currentPage === 2 ? 'default' : 'outline'}
                  size="sm"
                  className={currentPage === 2 ? 'bg-blue-600' : ''}
                  onClick={() => handlePageChange(2)}
                >
                  2
                </Button>
                <Button
                  variant={currentPage === 3 ? 'default' : 'outline'}
                  size="sm"
                  className={currentPage === 3 ? 'bg-blue-600' : ''}
                  onClick={() => handlePageChange(3)}
                >
                  3
                </Button>
                <span className="text-gray-500">...</span>
                <Button
                  variant={currentPage === 8 ? 'default' : 'outline'}
                  size="sm"
                  className={currentPage === 8 ? 'bg-blue-600' : ''}
                  onClick={() => handlePageChange(8)}
                >
                  8
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
