'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, Phone } from 'lucide-react';

const bookingFeatures = [
  {
    icon: Calendar,
    title: 'Easy Online Booking',
    description: 'Schedule your appointment in just a few clicks'
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Choose from available time slots that work for you'
  },
  {
    icon: CheckCircle,
    title: 'Instant Confirmation',
    description: 'Get immediate confirmation of your appointment'
  },
  {
    icon: Phone,
    title: '24/7 Support',
    description: 'Contact us anytime for assistance'
  }
];

export default function BookingHero() {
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
            Book Your
            <span className="text-blue-600"> Appointment</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Schedule your biokinetics therapy session with our licensed professional. 
            Choose from available time slots and services that best suit your needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bookingFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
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
              Ready to Start Your Health Journey?
            </h2>
            <p className="text-blue-100 mb-6">
              Book your appointment today and take the first step towards better health, 
              improved movement, and enhanced performance.
            </p>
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
