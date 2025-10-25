'use client';

import { motion } from 'framer-motion';
import { User, Clipboard, Activity, Target, CheckCircle } from 'lucide-react';

const processSteps = [
  {
    step: 1,
    icon: User,
    title: 'Initial Consultation',
    description: 'We begin with a comprehensive consultation to understand your health history, current concerns, and goals.',
    details: [
      'Health history review',
      'Current symptoms assessment',
      'Goal setting and planning',
      'Treatment expectations discussion'
    ]
  },
  {
    step: 2,
    icon: Clipboard,
    title: 'Comprehensive Assessment',
    description: 'Detailed evaluation of your movement patterns, posture, strength, and functional capacity.',
    details: [
      'Movement pattern analysis',
      'Postural assessment',
      'Strength and flexibility testing',
      'Functional movement screening'
    ]
  },
  {
    step: 3,
    icon: Activity,
    title: 'Treatment Planning',
    description: 'Development of a personalized treatment plan based on assessment findings and your specific goals.',
    details: [
      'Individualized program design',
      'Exercise prescription',
      'Treatment timeline planning',
      'Progress monitoring setup'
    ]
  },
  {
    step: 4,
    icon: Target,
    title: 'Treatment Implementation',
    description: 'Regular therapy sessions with ongoing monitoring, adjustments, and progress tracking.',
    details: [
      'Regular therapy sessions',
      'Exercise program progression',
      'Technique refinement',
      'Progress monitoring'
    ]
  },
  {
    step: 5,
    icon: CheckCircle,
    title: 'Maintenance & Follow-up',
    description: 'Long-term maintenance programs and follow-up care to ensure lasting results.',
    details: [
      'Maintenance program development',
      'Regular follow-up assessments',
      'Lifestyle modification guidance',
      'Ongoing support and education'
    ]
  }
];

export default function ServiceProcess() {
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
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Treatment Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our systematic approach ensures comprehensive care and optimal outcomes 
            for every patient we treat.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-blue-200"></div>
          
          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Step Number and Icon */}
                <div className="flex-shrink-0 mb-6 lg:mb-0">
                  <div className="relative">
                    <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <step.icon className="h-12 w-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="text-blue-600 font-bold text-sm">{step.step}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:ml-8' : 'lg:mr-8'}`}>
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 mb-4">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-gray-900">What to expect:</h4>
                      <ul className="space-y-1">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Begin Your Treatment Journey?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our systematic approach ensures you receive comprehensive care tailored to your 
              individual needs and goals. Contact us today to schedule your initial consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
              >
                Schedule Consultation
              </a>
              <a
                href="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-semibold"
              >
                Meet Our Team
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
