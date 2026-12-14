import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingConnect from '@/components/FloatingConnect';
import AgeGate from '@/components/AgeGate';
import { getSite } from '@/lib/api';
import { useFetch } from '@/hooks/useFetch';

export default function Layout({ children }) {
  const { data: site } = useFetch(() => getSite(), []);

  // Close the mobile menu on route change is handled in Navbar; ensure body scroll is reset.
  useEffect(() => {
    document.body.style.overflow = '';
  }, []);

  return (
    <AgeGate>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer site={site} />
        <FloatingConnect site={site} />
      </div>
    </AgeGate>
  );
}
