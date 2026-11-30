import type { Metadata } from 'next';
import './globals.css';
import SiteShell from '@/components/sites/nubone/SiteShell';
export const metadata: Metadata = { title: 'Nubone', icons: '/favicon.ico' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning><SiteShell>{children}</SiteShell></body></html>; }
