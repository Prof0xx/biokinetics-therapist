import { Metadata } from 'next';
import ContactHero from '@/components/ContactHero';
import ContactForm from '@/components/ContactForm';
import ContactInfo from '@/components/ContactInfo';
import Map from '@/components/Map';

export const metadata: Metadata = {
  title: 'Contact Us | Cape Town Biokinetics Therapy',
  description: 'Get in touch with our Cape Town biokinetics practice. Book appointments, ask questions, or visit our clinic for professional movement therapy.',
  keywords: 'contact biokinetics, Cape Town clinic, book appointment, biokinetics therapy contact',
};

export default function Contact() {
  return (
    <div className="min-h-screen">
      <ContactHero />
      <ContactForm />
      <ContactInfo />
      <Map />
    </div>
  );
}
