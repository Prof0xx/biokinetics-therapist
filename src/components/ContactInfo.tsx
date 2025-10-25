'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Car, Wifi, ParkingMeter } from 'lucide-react';

const businessHours = [
  { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Saturday', hours: '8:00 AM - 2:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
];

const facilities = [
  {
    icon: Car,
    title: 'Free Parking',
    description: 'Convenient parking available on-site'
  },
  {
    icon: Wifi,
    title: 'Free WiFi',
    description: 'Complimentary internet access for patients'
  },
  {
    icon: ParkingMeter,
    title: 'Accessible',
    description: 'Wheelchair accessible facilities'
  }
];

export default function ContactInfo() {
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
            Visit Our Practice
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our modern, well-equipped facility is designed to provide you with 
            the best possible biokinetics therapy experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Location & Hours */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Location */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Our Location</h3>
              </div>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <strong>Address:</strong><br />
                  123 Health Street<br />
                  Cape Town, 8001<br />
                  South Africa
                </p>
                <p className="text-gray-600 text-sm">
                  Located in the heart of Cape Town, easily accessible by car or public transport.
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Clock className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Business Hours</h3>
              </div>
              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{schedule.day}</span>
                    <span className="text-gray-600">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>Emergency appointments available</strong><br />
                  Contact us for urgent consultations outside regular hours.
                </p>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <p className="text-gray-700 font-medium">+27 21 123 4567</p>
                    <p className="text-gray-600 text-sm">Call for appointments</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <p className="text-gray-700 font-medium">info@biokinetics.co.za</p>
                    <p className="text-gray-600 text-sm">Email us anytime</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Facilities & Amenities */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Facilities */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Facilities & Amenities</h3>
              <div className="grid grid-cols-1 gap-4">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <facility.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{facility.title}</h4>
                      <p className="text-gray-600 text-sm">{facility.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What to Expect</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">
                    Arrive 10 minutes early for your first appointment
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">
                    Wear comfortable, loose-fitting clothing
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">
                    Bring any relevant medical reports or imaging
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">
                    Free parking available on-site
                  </p>
                </div>
              </div>
            </div>

            {/* Insurance & Payment */}
            <div className="bg-blue-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-semibold mb-4">Insurance & Payment</h3>
              <div className="space-y-3">
                <p className="text-blue-100">
                  We accept most major medical aids and offer flexible payment options.
                </p>
                <div className="space-y-2">
                  <p className="text-sm">✓ Medical Aid Accepted</p>
                  <p className="text-sm">✓ Cash & Card Payments</p>
                  <p className="text-sm">✓ Payment Plans Available</p>
                </div>
              </div>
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
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Book Your Appointment?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Contact us today to schedule your consultation and take the first step 
              towards better health and movement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+27211234567"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </a>
              <a
                href="mailto:info@biokinetics.co.za"
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-semibold"
              >
                <Mail className="h-5 w-5 mr-2" />
                Send Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
