import { LandingHero } from '@/components/landing/LandingHero';
import { LandingPlatforms } from '@/components/landing/LandingPlatforms';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingFooter } from '@/components/landing/LandingFooter';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-light-surface text-light-on-surface">
      <LandingHeader />
      <LandingHero />
      <LandingPlatforms />
      <LandingFooter />
    </main>
  );
}
