import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import KiroweenToggle from '@/components/KiroweenToggle';

export const metadata: Metadata = {
  title: 'CrisisSense AI - Personal Crisis Prediction | Kiroween 2024',
  description: 'AI-powered crisis and burnout risk prediction with AR visualization and blockchain ledger. Keep your life from turning into a real-world horror story.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground">
        <Navbar />
        <main className="min-h-screen relative pt-16">
          {children}
        </main>
        <Footer />
        <KiroweenToggle />
      </body>
    </html>
  );
}
