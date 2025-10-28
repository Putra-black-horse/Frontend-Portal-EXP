'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Star,
  Download,
  Shield,
  Zap,
  Users,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface AppDetailContentProps {
  app: any;
}

export function AppDetailContent({ app }: AppDetailContentProps) {
  const router = useRouter();
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  const nextScreenshot = () => {
    setCurrentScreenshot((prev) =>
      prev === app.screenshots.length - 1 ? 0 : prev + 1
    );
  };

  const prevScreenshot = () => {
    setCurrentScreenshot((prev) =>
      prev === 0 ? app.screenshots.length - 1 : prev - 1
    );
  };

  return (
    <div className="px-4 md:px-8 py-4 md:py-6">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          className="mb-6 gap-2 hover:bg-gray-100"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Marketplace
        </Button>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
            <div className={`w-20 h-20 ${app.bgColor} rounded-xl flex items-center justify-center text-4xl flex-shrink-0`}>
              {app.logo}
            </div>

            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-3 gap-3">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{app.name}</h1>
                  <p className="text-gray-600 text-base md:text-lg">{app.tagline}</p>
                </div>
                <Badge className="bg-blue-50 text-blue-700 border-blue-200">
                  {app.category}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(app.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">{app.rating}</span>
                  <span className="text-sm text-gray-500">({app.reviews} ulasan)</span>
                </div>

                <Separator orientation="vertical" className="h-4" />

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Download className="w-4 h-4" />
                  <span>{app.installations} instalasi</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Button className="bg-blue-600 hover:bg-blue-700 gap-2 w-full sm:w-auto">
                  <Download className="w-4 h-4" />
                  Pasang Aplikasi
                </Button>
                <Button variant="outline" className="gap-2 w-full sm:w-auto">
                  <ExternalLink className="w-4 h-4" />
                  Kunjungi Website
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <Shield className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800">
              <strong>Untuk menghindari aplikasi: Anda harus berbagi dengan Talentice</strong>
            </p>
            <Button variant="link" className="text-yellow-700 p-0 h-auto text-sm font-semibold">
              Selengkapnya Talentics
            </Button>
          </div>
        </div>

        <Card className="border-gray-200 mb-6">
          <CardContent className="p-6">
            <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video mb-4">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                <div className="text-white text-center">
                  <div className="text-6xl mb-2">{app.logo}</div>
                  <p className="text-lg">Screenshot {currentScreenshot + 1}</p>
                </div>
              </div>

              {app.screenshots.length > 1 && (
                <>
                  <button
                    onClick={prevScreenshot}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                  </button>

                  <button
                    onClick={nextScreenshot}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-800" />
                  </button>
                </>
              )}
            </div>

            <div className="flex gap-2 justify-center">
              {app.screenshots.map((screenshot: any, index: number) => (
                <button
                  key={screenshot.id}
                  onClick={() => setCurrentScreenshot(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentScreenshot === index
                      ? 'bg-blue-600'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="mb-6">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100">
            <TabsTrigger value="overview">Ringkasan</TabsTrigger>
            <TabsTrigger value="usage">Penggunaan</TabsTrigger>
            <TabsTrigger value="info">Informasi Tambahan</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Tentang Advance Recruitment</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {app.overview.description}
                </p>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Bagaimana Recruitment menggungakan proses HR Anda</h3>
                  <div className="space-y-2">
                    {app.overview.highlights.map((highlight: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Fitur Utama</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {app.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                        <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Persyaratan</h3>
                  <ul className="space-y-2">
                    {app.requirements.map((req: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <span className="text-blue-600 mt-1">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage" className="mt-6">
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cara Penggunaan</h2>
                <p className="text-gray-600 mb-6">
                  Ikuti langkah-langkah berikut untuk mulai menggunakan aplikasi ini dengan Mekari
                </p>

                <div className="space-y-6">
                  {app.usage.map((step: any) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-1">Butuh Bantuan?</h4>
                      <p className="text-sm text-blue-800">
                        Tim support kami siap membantu Anda 24/7. Hubungi kami melalui email atau live chat.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="info" className="mt-6">
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Informasi Tambahan</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">Kelompok pelihat</h3>
                    <p className="text-gray-900 font-medium">{app.additionalInfo.publisher}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">Pembaruan Terakhir</h3>
                    <p className="text-gray-900 font-medium">{app.additionalInfo.lastUpdate}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">Versi</h3>
                    <p className="text-gray-900 font-medium">{app.additionalInfo.version}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">Referenciai layanan</h3>
                    <Button variant="link" className="p-0 h-auto text-blue-600 font-medium">
                      {app.additionalInfo.support}
                    </Button>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">Website</h3>
                    <Button variant="link" className="p-0 h-auto text-blue-600 font-medium gap-2">
                      {app.additionalInfo.website}
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Ketentuan Penggunaan</h3>
                  <p className="text-sm text-gray-700 leading-relaxed mb-3">
                    Dengan menggunakan aplikasi ini, Anda menyetujui untuk berbagi data tertentu dengan {app.additionalInfo.publisher}.
                    Data yang dibagikan akan digunakan sesuai dengan kebijakan privasi masing-masing pihak.
                  </p>
                  <Button variant="link" className="p-0 h-auto text-blue-600 text-sm font-semibold">
                    Baca kebijakan privasi lengkap
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="border-gray-200 bg-gradient-to-br from-blue-50 to-cyan-50">
          <CardContent className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  Siap untuk memulai?
                </h3>
                <p className="text-gray-600">
                  Pasang {app.name} sekarang dan tingkatkan produktivitas tim Anda
                </p>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 gap-2 w-full md:w-auto">
                <Download className="w-5 h-5" />
                Pasang Sekarang
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
