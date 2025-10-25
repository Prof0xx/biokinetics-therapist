import { Metadata } from 'next';
import BlogHero from '@/components/BlogHero';
import BlogList from '@/components/BlogList';

export const metadata: Metadata = {
  title: 'Health Blog | Cape Town Biokinetics Therapy',
  description: 'Expert health tips, exercise advice, and wellness insights from our licensed biokineticist in Cape Town. Stay informed about movement, injury prevention, and optimal health.',
  keywords: 'health blog, biokinetics tips, exercise advice, wellness, injury prevention, Cape Town health',
};

export default function Blog() {
  return (
    <div className="min-h-screen">
      <BlogHero />
      <BlogList />
    </div>
  );
}
