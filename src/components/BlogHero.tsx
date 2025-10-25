'use client';

import { motion } from 'framer-motion';
import { BookOpen, Heart, Activity, Shield } from 'lucide-react';

const blogCategories = [
  {
    icon: Activity,
    title: 'Exercise & Movement',
    description: 'Tips for better movement patterns and exercise techniques'
  },
  {
    icon: Shield,
    title: 'Injury Prevention',
    description: 'How to prevent injuries and maintain optimal health'
  },
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Holistic approaches to health and lifestyle'
  },
  {
    icon: BookOpen,
    title: 'Expert Insights',
    description: 'Professional advice from our licensed biokineticist'
  }
];

export default function BlogHero() {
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
            Health & Wellness
            <span className="text-blue-600"> Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Expert insights, health tips, and wellness advice from our licensed biokineticist. 
            Stay informed about movement, exercise, and optimal health.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <category.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {category.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {category.description}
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
              Stay Updated with Health Tips
            </h2>
            <p className="text-blue-100 mb-6">
              Get the latest health insights, exercise tips, and wellness advice 
              delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 max-w-md px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
