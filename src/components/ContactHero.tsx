'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    details: '+27 21 123 4567',
    description: 'Speak directly with our team',
    action: 'tel:+27211234567'
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: 'info@biokinetics.co.za',
    description: 'Send us your questions',
    action: 'mailto:info@biokinetics.co.za'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    details: 'Cape Town, South Africa',
    description: 'Professional therapy center',
    action: '#location'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Mon-Fri: 8:00-18:00',
    description: 'Sat: 8:00-14:00',
    action: null
  }
];

export default function ContactHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Get in Touch with
            <span className="text-blue-600"> Our Team</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to start your journey to better health and movement? Contact us today 
            to schedule your consultation or ask any questions about our services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <method.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {method.title}
              </h3>
              <p className="text-blue-600 font-medium mb-2">
                {method.details}
              </p>
              <p className="text-gray-600 text-sm mb-4">
                {method.description}
              </p>
              {method.action && (
                <a
                  href={method.action}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                >
                  {method.title === 'Call Us' ? 'Call Now' : 
                   method.title === 'Email Us' ? 'Send Email' : 'Get Directions'}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-blue-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Why Choose Our Practice?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Patients Treated</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">95%</div>
                <div className="text-blue-100">Success Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
