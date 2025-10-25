'use client';

import { motion } from 'framer-motion';
import { Award, Clock, Users, Shield, Heart, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Licensed Professional',
    description: 'Fully licensed biokineticist with advanced qualifications and continuous education.',
    stat: '15+ Years Experience'
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Convenient appointment times including evenings and weekends to fit your schedule.',
    stat: '7 Days a Week'
  },
  {
    icon: Users,
    title: 'Personalized Care',
    description: 'Individual attention with customized treatment plans for each patient\'s unique needs.',
    stat: '1-on-1 Sessions'
  },
  {
    icon: Shield,
    title: 'Evidence-Based',
    description: 'Treatment approaches backed by scientific research and proven methodologies.',
    stat: '100% Evidence-Based'
  },
  {
    icon: Heart,
    title: 'Holistic Approach',
    description: 'Comprehensive care that addresses physical, mental, and emotional well-being.',
    stat: 'Whole-Person Care'
  },
  {
    icon: BookOpen,
    title: 'Patient Education',
    description: 'Empowering patients with knowledge and tools for long-term health and wellness.',
    stat: 'Education Focus'
  }
];

export default function WhyChooseUs() {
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
            Why Choose Our Biokinetics Practice?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine professional expertise, personalized care, and evidence-based treatment 
            to deliver exceptional biokinetics therapy in Cape Town.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium">
                    {feature.stat}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-blue-600 rounded-2xl p-8 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Patients Treated</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
