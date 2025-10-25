# Cape Town Biokinetics Therapy Website

A modern, professional website for a biokinetics therapy practice in Cape Town, South Africa. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with beautiful UI/UX
- **Professional Layout**: Clean, modern design optimized for healthcare
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **Contact Forms**: Functional contact forms with validation
- **Blog Section**: Health tips and wellness articles
- **Service Pages**: Detailed information about biokinetics services
- **About Page**: Professional qualifications and experience
- **Pricing Information**: Transparent pricing for all services

## Pages

- **Homepage**: Hero section, services overview, testimonials, and CTA
- **About**: Therapist bio, qualifications, experience, and philosophy
- **Services**: Detailed service offerings, process, and pricing
- **Contact**: Contact form, location, business hours, and map
- **Blog**: Health tips, exercise advice, and wellness insights

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Deployment**: Vercel

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## Deployment

This project is optimized for deployment on Vercel:

1. **Connect to Vercel**
   - Import your GitHub repository to Vercel
   - Vercel will automatically detect Next.js

2. **Environment Variables** (if needed)
   - Add any required environment variables in Vercel dashboard

3. **Deploy**
   - Vercel will automatically build and deploy your site

## Customization

### Content Updates
- Update contact information in `src/components/Header.tsx` and `src/components/Footer.tsx`
- Modify service details in `src/components/DetailedServices.tsx`
- Update pricing in `src/components/Pricing.tsx`
- Customize blog posts in `src/components/BlogList.tsx`

### Styling
- Colors and themes can be modified in `tailwind.config.js`
- Component styles are in individual component files

### SEO
- Update meta tags in `src/app/layout.tsx`
- Modify page-specific metadata in each page file

## Project Structure

```
src/
├── app/
│   ├── about/
│   ├── blog/
│   ├── contact/
│   ├── services/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutHero.tsx
│   ├── BlogHero.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── ... (other components)
└── globals.css
```

## Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for better performance
- **SEO**: Meta tags, structured data, and semantic HTML
- **Accessibility**: WCAG compliant design and navigation

## Support

For questions or support regarding this website template, please contact the development team.

## License

This project is licensed under the MIT License.