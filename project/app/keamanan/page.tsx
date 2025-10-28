'use client';

import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, EyeOff, Monitor, Smartphone, Laptop } from 'lucide-react';
import { useState } from 'react';

const devices = [
  {
    icon: Monitor,
    name: 'Chrome di Windows 10',
    location: 'Jakarta, Indonesia',
    status: 'Perangkat ini',
    lastActive: 'Aktif sekarang',
  },
  {
    icon: Smartphone,
    name: 'Aplikasi Mobile di iPhone 14 Pro',
    location: 'Bandung, Indonesia',
    lastActive: 'Aktif 5 menit lalu',
  },
  {
    icon: Laptop,
    name: 'Safari di Macbook Pro',
    location: 'Surabaya, Indonesia',
    lastActive: 'Aktif 2 jam lalu',
  },
];

export default function KeamananPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Keamanan" userName="Budi Santoso" userRole="Admin" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-200">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-xl">Ubah Kata Sandi</CardTitle>
                <CardDescription>
                  Gunakan kata sandi yang kuat dan unik untuk melindungi akun Anda.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6 max-w-xl">
                  <div>
                    <Label htmlFor="current-password" className="text-sm font-medium text-gray-700 mb-2 block">
                      Kata Sandi Saat Ini
                    </Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showCurrentPassword ? 'text' : 'password'}
                        placeholder="Masukkan kata sandi Anda"
                        className="bg-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="new-password" className="text-sm font-medium text-gray-700 mb-2 block">
                        Kata Sandi Baru
                      </Label>
                      <div className="relative">
                        <Input
                          id="new-password"
                          type={showNewPassword ? 'text' : 'password'}
                          placeholder="Masukkan kata sandi baru"
                          className="bg-white pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="confirm-password" className="text-sm font-medium text-gray-700 mb-2 block">
                        Konfirmasi Kata Sandi Baru
                      </Label>
                      <div className="relative">
                        <Input
                          id="confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Konfirmasi kata sandi baru"
                          className="bg-white pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-end">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Perbarui Kata Sandi
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 mt-8">
              <CardHeader className="border-b border-gray-200">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl">Perangkat Terhubung</CardTitle>
                    <CardDescription>
                      Ini adalah daftar perangkat yang saat ini masuk ke akun Anda.
                    </CardDescription>
                  </div>
                  <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50 w-full md:w-auto">
                    Keluarkan Semua Perangkat
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {devices.map((device, index) => {
                    const Icon = device.icon;
                    return (
                      <div key={index} className="flex flex-col sm:flex-row items-start justify-between gap-4 pb-6 border-b border-gray-200 last:border-0">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-gray-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900">{device.name}</h4>
                              {device.status && (
                                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200 text-xs">
                                  {device.status}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{device.location}</p>
                            <p className="text-sm text-gray-500">{device.lastActive}</p>
                          </div>
                        </div>
                        {!device.status && (
                          <Button variant="outline" size="sm" className="w-full sm:w-auto">
                            Keluarkan
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
