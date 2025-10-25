'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Trophy } from 'lucide-react';

const experience = [
  {
    year: '2020 - Present',
    title: 'Senior Biokineticist',
    organization: 'Cape Town Biokinetics Practice',
    location: 'Cape Town, South Africa',
    description: 'Leading a comprehensive biokinetics practice specializing in movement therapy, injury prevention, and performance optimization.',
    achievements: [
      'Treated 500+ patients with 95% success rate',
      'Developed specialized programs for athletes and office workers',
      'Published research in international journals'
    ]
  },
  {
    year: '2015 - 2020',
    title: 'Clinical Biokineticist',
    organization: 'Groote Schuur Hospital',
    location: 'Cape Town, South Africa',
    description: 'Provided rehabilitation services for post-surgical patients and chronic disease management through exercise therapy.',
    achievements: [
      'Specialized in cardiac and pulmonary rehabilitation',
      'Worked with multidisciplinary healthcare teams',
      'Developed evidence-based treatment protocols'
    ]
  },
  {
    year: '2012 - 2015',
    title: 'Sports Biokineticist',
    organization: 'Western Province Rugby',
    location: 'Cape Town, South Africa',
    description: 'Provided movement analysis and injury prevention services for professional rugby players.',
    achievements: [
      'Reduced injury rates by 40% through preventive programs',
      'Improved player performance metrics',
      'Developed sport-specific training protocols'
    ]
  },
  {
    year: '2010 - 2012',
    title: 'Junior Biokineticist',
    organization: 'University of Cape Town Sports Science',
    location: 'Cape Town, South Africa',
    description: 'Conducted research and provided clinical services in the university\'s sports science department.',
    achievements: [
      'Published 3 peer-reviewed research papers',
      'Presented at international conferences',
      'Mentored undergraduate students'
    ]
  }
];

export default function Experience() {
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
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Over 15 years of dedicated experience in biokinetics, 
            helping patients achieve optimal health and movement.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {exp.title}
                      </h3>
                      <p className="text-blue-600 font-medium">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">{exp.location}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600 font-medium">{exp.year}</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    {exp.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 flex items-center">
                      <Trophy className="h-4 w-4 text-yellow-500 mr-2" />
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 bg-blue-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            Ready to Experience Professional Care?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            With extensive experience and proven results, we're committed to helping you 
            achieve your health and movement goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
            >
              Book Your Consultation
            </a>
            <a
              href="/services"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors duration-200 font-semibold"
            >
              View Our Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
