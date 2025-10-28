import { appData, getDefaultAppData } from '@/lib/appData';
import { AppDetailPageClient } from './client';

export function generateStaticParams() {
  return [
    { appName: 'google-workspace' },
    { appName: 'slack' },
    { appName: 'mailchimp' },
    { appName: 'xendit' },
    { appName: 'zapier' },
    { appName: 'facebook-leads' },
    { appName: 'quickbooks' },
    { appName: 'hubspot-crm' },
    { appName: 'bamboohr' },
    { appName: 'richzspot-analytics' },
    { appName: 'marketing-automation' },
    { appName: 'time-tracker' }
  ];
}

export default async function AppDetailPage({ params }: { params: Promise<{ appName: string }> }) {
  const { appName } = await params;
  const app = appData[appName] || getDefaultAppData(appName);

  return <AppDetailPageClient app={app} />;
}
