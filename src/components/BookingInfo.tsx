'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';

const bookingInfo = [
  {
    icon: Clock,
    title: 'Appointment Duration',
    description: 'Initial consultations are 90 minutes, follow-up sessions are 60 minutes',
    details: [
      'Initial Consultation: 90 minutes',
      'Follow-up Sessions: 60 minutes',
      'Maintenance Sessions: 45 minutes'
    ]
  },
  {
    icon: MapPin,
    title: 'Location & Parking',
    description: 'Our practice is conveniently located with free parking available',
    details: [
      '123 Health Street, Cape Town',
      'Free parking on-site',
      'Wheelchair accessible',
      'Public transport nearby'
    ]
  },
  {
    icon: CheckCircle,
    title: 'What to Bring',
    description: 'Please bring the following items to your appointment',
    details: [
      'Valid ID or driver\'s license',
      'Medical aid card (if applicable)',
      'Previous medical reports',
      'Comfortable clothing for movement'
    ]
  }
];

const preparationTips = [
  'Arrive 10 minutes early for your first appointment',
  'Wear comfortable, loose-fitting clothing',
  'Bring any relevant medical reports or imaging',
  'List any current medications or supplements',
  'Prepare questions about your health goals',
  'Stay hydrated before your appointment'
];

const policies = [
  {
    icon: AlertCircle,
    title: 'Cancellation Policy',
    description: 'Please provide 24 hours notice for cancellations to avoid fees'
  },
  {
    icon: CheckCircle,
    title: 'Rescheduling',
    description: 'Free rescheduling with 24 hours notice'
  },
  {
    icon: Phone,
    title: 'Emergency Contact',
    description: 'Call +27 21 123 4567 for urgent changes'
  }
];

export default function BookingInfo() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Important Information
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about your appointment and our practice policies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {bookingInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <info.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {info.title}
                </h3>
              </div>
              
              <p className="text-gray-600 mb-4">
                {info.description}
              </p>
              
              <ul className="space-y-2">
                {info.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Preparation Tips */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Preparation Tips
            </h3>
            <div className="space-y-3">
              {preparationTips.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700 text-sm">{tip}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Policies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Practice Policies
            </h3>
            <div className="space-y-4">
              {policies.map((policy, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                    <policy.icon className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {policy.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {policy.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Need Help with Booking?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              If you have any questions about booking or need assistance, 
              our team is here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+27211234567"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Us: +27 21 123 4567
              </a>
              <a
                href="mailto:info@biokinetics.co.za"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors duration-200 font-semibold"
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
