'use client';

import { motion } from 'framer-motion';
import { Check, Star, Clock, Users } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Initial Consultation',
    price: 'R800',
    duration: '90 minutes',
    description: 'Comprehensive assessment and treatment planning',
    features: [
      'Complete health history review',
      'Movement pattern analysis',
      'Postural assessment',
      'Strength and flexibility testing',
      'Personalized treatment plan',
      'Written assessment report'
    ],
    popular: false
  },
  {
    name: 'Follow-up Session',
    price: 'R600',
    duration: '60 minutes',
    description: 'Ongoing treatment and progress monitoring',
    features: [
      'Exercise program progression',
      'Technique refinement',
      'Progress assessment',
      'Program adjustments',
      'Home exercise guidance',
      'Lifestyle recommendations'
    ],
    popular: true
  },
  {
    name: 'Maintenance Session',
    price: 'R500',
    duration: '45 minutes',
    description: 'Long-term maintenance and wellness',
    features: [
      'Maintenance exercise program',
      'Movement quality check',
      'Injury prevention focus',
      'Wellness coaching',
      'Lifestyle support',
      'Progress tracking'
    ],
    popular: false
  }
];

const packages = [
  {
    name: 'Starter Package',
    price: 'R2,200',
    sessions: '3 sessions',
    description: 'Perfect for new patients',
    includes: [
      '1 Initial Consultation (90 min)',
      '2 Follow-up Sessions (60 min each)',
      'Personalized treatment plan',
      'Home exercise program',
      'Progress tracking'
    ],
    savings: 'Save R200'
  },
  {
    name: 'Comprehensive Package',
    price: 'R4,000',
    sessions: '6 sessions',
    description: 'Most popular choice',
    includes: [
      '1 Initial Consultation (90 min)',
      '5 Follow-up Sessions (60 min each)',
      'Comprehensive treatment plan',
      'Detailed home exercise program',
      'Progress monitoring',
      'Lifestyle guidance'
    ],
    savings: 'Save R600',
    popular: true
  },
  {
    name: 'Premium Package',
    price: 'R7,500',
    sessions: '12 sessions',
    description: 'Complete transformation program',
    includes: [
      '1 Initial Consultation (90 min)',
      '11 Follow-up Sessions (60 min each)',
      'Comprehensive assessment',
      'Advanced treatment protocols',
      'Detailed progress tracking',
      'Lifestyle modification program',
      'Maintenance planning'
    ],
    savings: 'Save R1,500'
  }
];

export default function Pricing() {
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
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Clear, upfront pricing with no hidden fees. Choose the option that best fits 
            your needs and budget.
          </p>
        </motion.div>

        {/* Individual Sessions */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Individual Sessions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 ${
                  plan.popular ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h4>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {plan.price}
                  </div>
                  <div className="flex items-center justify-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {plan.duration}
                  </div>
                </div>
                
                <p className="text-gray-600 text-center mb-6">
                  {plan.description}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a
                  href="/contact"
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Book This Session
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Package Deals */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Package Deals
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 ${
                  pkg.popular ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Best Value
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h4>
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {pkg.price}
                  </div>
                  <div className="flex items-center justify-center text-gray-600 mb-2">
                    <Users className="h-4 w-4 mr-2" />
                    {pkg.sessions}
                  </div>
                  <div className="text-green-600 font-semibold">
                    {pkg.savings}
                  </div>
                </div>
                
                <p className="text-gray-600 text-center mb-6">
                  {pkg.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <a
                  href="/contact"
                  className={`block w-full text-center py-4 rounded-lg font-semibold transition-colors duration-200 ${
                    pkg.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Choose This Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Payment Options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Cash & Card</h4>
                <p className="text-gray-600 text-sm">Accepted at the practice</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Medical Aid</h4>
                <p className="text-gray-600 text-sm">Most medical aids accepted</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Payment Plans</h4>
                <p className="text-gray-600 text-sm">Flexible payment options available</p>
              </div>
            </div>
            <div className="mt-6">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
              >
                Book Your Session Today
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
