'use client';

import { motion } from 'framer-motion';
import { Heart, Brain, Target, Users, Lightbulb, Shield } from 'lucide-react';

const philosophyPoints = [
  {
    icon: Heart,
    title: 'Patient-Centered Care',
    description: 'Every treatment plan is tailored to the individual needs, goals, and circumstances of each patient.'
  },
  {
    icon: Brain,
    title: 'Evidence-Based Practice',
    description: 'All treatments are grounded in scientific research and proven methodologies for optimal outcomes.'
  },
  {
    icon: Target,
    title: 'Holistic Approach',
    description: 'We address the whole person, considering physical, mental, and emotional aspects of health and wellness.'
  },
  {
    icon: Users,
    title: 'Collaborative Partnership',
    description: 'We work together with patients as partners in their health journey, empowering them with knowledge and tools.'
  },
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    description: 'We stay current with the latest research and techniques to provide the most effective treatments.'
  },
  {
    icon: Shield,
    title: 'Prevention Focus',
    description: 'We emphasize prevention and education to help patients maintain long-term health and prevent future issues.'
  }
];

const values = [
  'Integrity and professionalism in all interactions',
  'Compassionate care with genuine concern for patient wellbeing',
  'Excellence in treatment delivery and outcomes',
  'Respect for individual differences and cultural diversity',
  'Transparency in communication and treatment planning',
  'Commitment to ongoing professional development'
];

export default function Philosophy() {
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
            Our Philosophy & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our approach to biokinetics therapy is guided by core principles that ensure 
            the highest quality of care and the best possible outcomes for our patients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {philosophyPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <point.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {point.title}
              </h3>
              <p className="text-gray-600">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white rounded-lg p-4 shadow-sm"
              >
                <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                <p className="text-gray-700 font-medium">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Experience the Difference
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our philosophy of patient-centered, evidence-based care ensures that you receive 
              the most effective treatment tailored to your unique needs and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
              >
                Schedule Your Consultation
              </a>
              <a
                href="/services"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors duration-200 font-semibold"
              >
                Learn About Our Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
