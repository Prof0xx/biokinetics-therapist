'use client';

import { motion } from 'framer-motion';
import { Activity, Heart, Shield, Zap, Users, Target } from 'lucide-react';

const services = [
  {
    icon: Activity,
    title: 'Movement Assessment',
    description: 'Comprehensive evaluation of movement patterns, posture, and biomechanics to identify areas for improvement.',
    features: ['Postural Analysis', 'Gait Assessment', 'Range of Motion Testing']
  },
  {
    icon: Heart,
    title: 'Exercise Therapy',
    description: 'Personalized exercise programs designed to improve strength, flexibility, and overall physical function.',
    features: ['Strength Training', 'Flexibility Programs', 'Cardiovascular Conditioning']
  },
  {
    icon: Shield,
    title: 'Injury Prevention',
    description: 'Proactive strategies and exercises to prevent injuries and maintain optimal physical health.',
    features: ['Risk Assessment', 'Preventive Exercises', 'Education Programs']
  },
  {
    icon: Zap,
    title: 'Performance Enhancement',
    description: 'Specialized training programs to optimize athletic performance and movement efficiency.',
    features: ['Sport-Specific Training', 'Power Development', 'Agility Training']
  },
  {
    icon: Users,
    title: 'Rehabilitation',
    description: 'Evidence-based rehabilitation programs for recovery from injuries and surgical procedures.',
    features: ['Post-Surgical Rehab', 'Injury Recovery', 'Functional Restoration']
  },
  {
    icon: Target,
    title: 'Health Optimization',
    description: 'Holistic approach to improving overall health, wellness, and quality of life.',
    features: ['Lifestyle Modification', 'Stress Management', 'Wellness Coaching']
  }
];

export default function ServicesOverview() {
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
            Our Specialized Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive biokinetics therapy services tailored to your individual needs 
            and health goals in Cape Town.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <service.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/services"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold text-lg"
          >
            View All Services
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
