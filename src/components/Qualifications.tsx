'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Shield } from 'lucide-react';

const qualifications = [
  {
    icon: GraduationCap,
    title: 'Master of Science in Biokinetics',
    institution: 'University of Cape Town',
    year: '2010',
    description: 'Advanced degree specializing in human movement science and exercise therapy.'
  },
  {
    icon: Award,
    title: 'PhD in Exercise Science',
    institution: 'Stellenbosch University',
    year: '2015',
    description: 'Doctoral research in movement patterns and injury prevention strategies.'
  },
  {
    icon: Shield,
    title: 'Licensed Biokineticist',
    institution: 'Health Professions Council of South Africa',
    year: '2010',
    description: 'Fully licensed and registered with HPCSA for professional practice.'
  },
  {
    icon: BookOpen,
    title: 'Certified Exercise Physiologist',
    institution: 'American College of Sports Medicine',
    year: '2012',
    description: 'International certification in exercise physiology and prescription.'
  }
];

const certifications = [
  'Advanced Movement Assessment Techniques',
  'Sports Performance Optimization',
  'Injury Prevention and Rehabilitation',
  'Postural Analysis and Correction',
  'Exercise Prescription for Special Populations',
  'Biomechanical Analysis',
  'Functional Movement Screening',
  'Chronic Disease Management through Exercise'
];

export default function Qualifications() {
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
            Professional Qualifications
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Extensive education and continuous professional development ensure 
            the highest quality of care for all our patients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {qualifications.map((qual, index) => (
            <motion.div
              key={qual.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <qual.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {qual.title}
                  </h3>
                  <p className="text-blue-600 font-medium mb-2">
                    {qual.institution} • {qual.year}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {qual.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-blue-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Additional Certifications & Specializations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow duration-200"
              >
                <p className="text-sm font-medium text-gray-700">{cert}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
