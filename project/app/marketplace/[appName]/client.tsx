'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { AppDetailContent } from '@/components/AppDetailContent';

interface AppDetailPageClientProps {
  app: any;
}

export function AppDetailPageClient({ app }: AppDetailPageClientProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Marketplace" userName="Mekari" onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1">
          <AppDetailContent app={app} />
        </main>
      </div>
    </div>
  );
}
