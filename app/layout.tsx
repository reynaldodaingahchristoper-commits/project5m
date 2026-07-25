import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PinjamJamin - Platform Gadai HP & Sepeda Motor',
  description: 'Sistem Gadai HP & Sepeda Motor Offline Outlet (e-KYC & Manual Billing System)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
