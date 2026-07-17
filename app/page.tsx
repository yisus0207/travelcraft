import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Destinations } from '@/components/landing/destinations';
import { Testimonials } from '@/components/landing/testimonials';
import { Faq } from '@/components/landing/faq';
import { CallToAction } from '@/components/landing/cta';
import { Footer } from '@/components/layout/footer';
import { FlightPath } from '@/components/landing/flight-path';

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <FlightPath />
      <Hero />
      <Features />
      <HowItWorks />
      <Destinations />
      <Testimonials />
      <Faq />
      <CallToAction />
      <Footer />
    </div>
  );
}
