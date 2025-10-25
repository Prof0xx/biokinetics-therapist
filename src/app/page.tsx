import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </div>
  );
}
