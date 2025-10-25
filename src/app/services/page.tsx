import { Metadata } from 'next';
import ServicesHero from '@/components/ServicesHero';
import DetailedServices from '@/components/DetailedServices';
import ServiceProcess from '@/components/ServiceProcess';
import Pricing from '@/components/Pricing';

export const metadata: Metadata = {
  title: 'Our Services | Cape Town Biokinetics Therapy',
  description: 'Comprehensive biokinetics services including movement assessment, exercise therapy, rehabilitation, and performance enhancement in Cape Town.',
  keywords: 'biokinetics services, movement therapy, exercise therapy, rehabilitation, injury prevention, Cape Town',
};

export default function Services() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <DetailedServices />
      <ServiceProcess />
      <Pricing />
    </div>
  );
}
