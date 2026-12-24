import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ComparatorClient } from '@/components/ComparatorClient';

export default function TransitairesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-10">
            <div className="h-10 w-64 rounded-lg bg-surface-container-low animate-pulse" />
          </main>
        }
      >
        <ComparatorClient />
      </Suspense>
      <Footer />
    </div>
  );
}
