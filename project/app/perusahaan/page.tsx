'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search } from 'lucide-react';

export default function PerusahaanPage() {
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
        <Header title="Perusahaan" userName="Jane Doe" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-200">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-xl">Informasi Perusahaan</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="company-name" className="text-sm font-medium text-gray-700 mb-2 block">
                      Nama Perusahaan
                    </Label>
                    <Input
                      id="company-name"
                      defaultValue="PT Inovasi Digital"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="industry" className="text-sm font-medium text-gray-700 mb-2 block">
                      Industri
                    </Label>
                    <Select defaultValue="tech">
                      <SelectTrigger id="industry" className="bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech">Teknologi Informasi</SelectItem>
                        <SelectItem value="finance">Keuangan</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="manufacturing">Manufaktur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="employees" className="text-sm font-medium text-gray-700 mb-2 block">
                      Jumlah Karyawan
                    </Label>
                    <Select defaultValue="1-10">
                      <SelectTrigger id="employees" className="bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10</SelectItem>
                        <SelectItem value="11-50">11-50</SelectItem>
                        <SelectItem value="51-200">51-200</SelectItem>
                        <SelectItem value="201-500">201-500</SelectItem>
                        <SelectItem value="501+">501+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="npwp" className="text-sm font-medium text-gray-700 mb-2 block">
                      NPWP Perusahaan
                    </Label>
                    <Input
                      id="npwp"
                      placeholder="Contoh: 01.234.567.8-901.234"
                      className="bg-white"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700 mb-2 block">
                    Alamat Lengkap Perusahaan
                  </Label>
                  <Textarea
                    id="address"
                    placeholder="Masukkan alamat lengkap perusahaan"
                    className="bg-white min-h-[120px]"
                  />
                </div>
                <div className="flex flex-col sm:flex-row justify-end">
                  <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                    Simpan Informasi Perusahaan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
