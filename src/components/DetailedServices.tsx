'use client';

import { motion } from 'framer-motion';
import { Activity, Heart, Shield, Zap, Users, Target, Clock, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: Activity,
    title: 'Movement Assessment',
    description: 'Comprehensive evaluation of movement patterns, posture, and biomechanics to identify areas for improvement and potential injury risks.',
    duration: '60-90 minutes',
    includes: [
      'Postural analysis and screening',
      'Gait and movement pattern assessment',
      'Range of motion testing',
      'Muscle strength evaluation',
      'Functional movement screening',
      'Detailed written report'
    ],
    benefits: [
      'Identify movement imbalances',
      'Prevent future injuries',
      'Optimize movement efficiency',
      'Baseline for treatment planning'
    ]
  },
  {
    icon: Heart,
    title: 'Exercise Therapy',
    description: 'Personalized exercise programs designed to improve strength, flexibility, cardiovascular health, and overall physical function.',
    duration: '45-60 minutes',
    includes: [
      'Individualized exercise prescription',
      'Strength and conditioning programs',
      'Flexibility and mobility training',
      'Cardiovascular conditioning',
      'Functional movement training',
      'Progress monitoring and adjustments'
    ],
    benefits: [
      'Improved physical fitness',
      'Enhanced functional capacity',
      'Better quality of life',
      'Reduced risk of chronic diseases'
    ]
  },
  {
    icon: Shield,
    title: 'Injury Prevention',
    description: 'Proactive strategies and exercises to prevent injuries, maintain optimal physical health, and reduce risk factors.',
    duration: '45-60 minutes',
    includes: [
      'Risk factor assessment',
      'Preventive exercise programs',
      'Movement education and training',
      'Ergonomic assessment and advice',
      'Lifestyle modification guidance',
      'Regular monitoring and updates'
    ],
    benefits: [
      'Reduced injury risk',
      'Improved movement quality',
      'Enhanced performance',
      'Long-term health maintenance'
    ]
  },
  {
    icon: Zap,
    title: 'Performance Enhancement',
    description: 'Specialized training programs to optimize athletic performance, movement efficiency, and functional capacity.',
    duration: '60-90 minutes',
    includes: [
      'Sport-specific movement analysis',
      'Performance testing and assessment',
      'Power and agility development',
      'Movement efficiency training',
      'Recovery and regeneration protocols',
      'Competition preparation'
    ],
    benefits: [
      'Improved athletic performance',
      'Enhanced movement efficiency',
      'Reduced injury risk',
      'Competitive advantage'
    ]
  },
  {
    icon: Users,
    title: 'Rehabilitation',
    description: 'Evidence-based rehabilitation programs for recovery from injuries, surgical procedures, and chronic conditions.',
    duration: '45-75 minutes',
    includes: [
      'Post-injury assessment',
      'Recovery exercise programs',
      'Pain management strategies',
      'Functional restoration',
      'Return-to-activity protocols',
      'Long-term maintenance programs'
    ],
    benefits: [
      'Faster recovery times',
      'Improved functional outcomes',
      'Reduced pain and discomfort',
      'Prevention of re-injury'
    ]
  },
  {
    icon: Target,
    title: 'Health Optimization',
    description: 'Holistic approach to improving overall health, wellness, and quality of life through movement and exercise.',
    duration: '60-90 minutes',
    includes: [
      'Comprehensive health assessment',
      'Lifestyle evaluation and planning',
      'Stress management through movement',
      'Wellness coaching and education',
      'Chronic disease management',
      'Long-term health planning'
    ],
    benefits: [
      'Improved overall health',
      'Enhanced quality of life',
      'Better stress management',
      'Long-term wellness'
    ]
  }
];

export default function DetailedServices() {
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
            Detailed Service Offerings
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive biokinetics services are tailored to meet your individual needs 
            and health goals, delivered by licensed professionals.
          </p>
        </motion.div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Service Info */}
                <div className="lg:col-span-1">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <service.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                      <div className="flex items-center text-blue-600 font-medium">
                        <Clock className="h-4 w-4 mr-2" />
                        {service.duration}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">
                    {service.description}
                  </p>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service Details */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    What's Included:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.includes.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700 text-sm">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Treatment?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Contact us today to schedule your initial consultation and begin your journey 
              to better health and movement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
              >
                Book Your Consultation
              </a>
              <a
                href="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors duration-200 font-semibold"
              >
                Learn About Our Team
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
