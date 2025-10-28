'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AkunAndaPage() {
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
        <Header title="Akun Anda" userName="Budi Santoso" userRole="Admin" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-200">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-xl">Informasi Pribadi</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">
                      Nama Lengkap
                    </Label>
                    <Input
                      id="name"
                      defaultValue="Budi Santoso"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                      Alamat Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="budi.s@example.com"
                      className="bg-white"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Nomor Telepon
                    </Label>
                    <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                      Terverifikasi
                    </Badge>
                  </div>
                  <Input
                    id="phone"
                    defaultValue="081234567890"
                    className="bg-white"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 mt-8">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-xl">Preferensi</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="max-w-md">
                  <Label htmlFor="language" className="text-sm font-medium text-gray-700 mb-2 block">
                    Pilihan Bahasa
                  </Label>
                  <Select defaultValue="id">
                    <SelectTrigger id="language" className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="id">Bahasa Indonesia</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row justify-end gap-3">
              <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                Simpan Perubahan
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
