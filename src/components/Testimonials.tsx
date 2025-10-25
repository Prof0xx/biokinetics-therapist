'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Marathon Runner',
    image: '/api/placeholder/80/80',
    content: 'The biokinetics therapy helped me recover from my knee injury and get back to running stronger than ever. The personalized exercise program was exactly what I needed.',
    rating: 5
  },
  {
    name: 'David Thompson',
    role: 'Office Worker',
    image: '/api/placeholder/80/80',
    content: 'After years of back pain from sitting at a desk, the movement assessment and therapy program completely transformed my posture and eliminated my pain.',
    rating: 5
  },
  {
    name: 'Lisa Chen',
    role: 'Fitness Enthusiast',
    image: '/api/placeholder/80/80',
    content: 'The professional approach and evidence-based treatment helped me understand my body better and prevent future injuries. Highly recommended!',
    rating: 5
  },
  {
    name: 'Michael Rodriguez',
    role: 'Retired Teacher',
    image: '/api/placeholder/80/80',
    content: 'At 65, I thought my active days were behind me. The rehabilitation program gave me back my mobility and confidence. I\'m more active now than I was 10 years ago.',
    rating: 5
  },
  {
    name: 'Emma Wilson',
    role: 'Professional Dancer',
    image: '/api/placeholder/80/80',
    content: 'The performance enhancement program was incredible. My flexibility, strength, and movement quality improved dramatically. The therapist really understands movement.',
    rating: 5
  },
  {
    name: 'James Brown',
    role: 'Golf Enthusiast',
    image: '/api/placeholder/80/80',
    content: 'The sport-specific training for golf improved my swing mechanics and reduced my back pain. I\'m playing better golf and feeling great.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from real people who have transformed their health and lives 
            through our biokinetics therapy services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 relative"
            >
              <Quote className="h-8 w-8 text-blue-200 absolute top-4 right-4" />
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-blue-50 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-600 mb-6">
              Join hundreds of satisfied patients who have improved their health, 
              performance, and quality of life through our professional biokinetics therapy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
              >
                Book Your Consultation
              </a>
              <a
                href="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-semibold"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
