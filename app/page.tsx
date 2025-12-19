import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Team from '@/components/Team';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Gallery from '@/components/Gallery';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Team />
      <About />
      <Contact />
      <Features />
      <Testimonials />
      <Pricing />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}
