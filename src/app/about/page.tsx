import { Metadata } from 'next';
import AboutHero from '@/components/AboutHero';
import Qualifications from '@/components/Qualifications';
import Experience from '@/components/Experience';
import Philosophy from '@/components/Philosophy';

export const metadata: Metadata = {
  title: 'About Us | Cape Town Biokinetics Therapy',
  description: 'Learn about our licensed biokineticist with 15+ years of experience in Cape Town. Professional movement therapy and exercise prescription services.',
  keywords: 'about biokinetics, Cape Town therapist, licensed biokineticist, movement therapy, exercise therapy, qualifications',
};

export default function About() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <Qualifications />
      <Experience />
      <Philosophy />
    </div>
  );
}
