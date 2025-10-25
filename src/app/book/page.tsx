import { Metadata } from 'next';
import BookingHero from '@/components/BookingHero';
import BookingForm from '@/components/BookingForm';
import BookingInfo from '@/components/BookingInfo';

export const metadata: Metadata = {
  title: 'Book Appointment | Cape Town Biokinetics Therapy',
  description: 'Schedule your biokinetics therapy appointment online. Choose from available time slots and services for professional movement therapy in Cape Town.',
  keywords: 'book appointment, biokinetics therapy, Cape Town, schedule, online booking',
};

export default function Book() {
  return (
    <div className="min-h-screen">
      <BookingHero />
      <BookingForm />
      <BookingInfo />
    </div>
  );
}
