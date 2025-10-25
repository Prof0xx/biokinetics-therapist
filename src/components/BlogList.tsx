'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Importance of Postural Assessment in Daily Life',
    excerpt: 'Learn how proper posture assessment can prevent chronic pain and improve your overall health and well-being.',
    content: 'Postural assessment is a crucial component of biokinetics therapy that helps identify imbalances and potential injury risks...',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Movement Assessment',
    image: '/api/placeholder/400/250',
    featured: true
  },
  {
    id: 2,
    title: 'Exercise Therapy for Office Workers: Combatting Sedentary Lifestyle',
    excerpt: 'Discover effective exercises and strategies to counteract the negative effects of prolonged sitting and improve your workplace health.',
    content: 'Office workers face unique challenges when it comes to maintaining good health and movement patterns...',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-10',
    readTime: '7 min read',
    category: 'Exercise Therapy',
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 3,
    title: 'Preventing Running Injuries: A Biokinetics Perspective',
    excerpt: 'Learn evidence-based strategies to prevent common running injuries and improve your running performance safely.',
    content: 'Running is an excellent form of exercise, but it can also lead to various injuries if not approached correctly...',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-05',
    readTime: '6 min read',
    category: 'Injury Prevention',
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 4,
    title: 'The Role of Movement in Mental Health',
    excerpt: 'Explore the powerful connection between physical movement and mental well-being, and how exercise can improve your mood.',
    content: 'The relationship between physical movement and mental health is well-documented in scientific literature...',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-01',
    readTime: '8 min read',
    category: 'Health & Wellness',
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 5,
    title: 'Functional Movement Screening: What It Means for You',
    excerpt: 'Understand how functional movement screening can identify movement limitations and help optimize your physical performance.',
    content: 'Functional Movement Screening (FMS) is a systematic approach to identifying movement patterns...',
    author: 'Dr. Sarah Johnson',
    date: '2023-12-28',
    readTime: '6 min read',
    category: 'Movement Assessment',
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 6,
    title: 'Recovery Strategies for Athletes: Beyond Rest',
    excerpt: 'Learn comprehensive recovery techniques that go beyond simple rest to optimize athletic performance and prevent burnout.',
    content: 'Recovery is an essential component of athletic training that is often overlooked or misunderstood...',
    author: 'Dr. Sarah Johnson',
    date: '2023-12-25',
    readTime: '9 min read',
    category: 'Performance Enhancement',
    image: '/api/placeholder/400/250',
    featured: false
  }
];

const categories = [
  'All Posts',
  'Movement Assessment',
  'Exercise Therapy',
  'Injury Prevention',
  'Health & Wellness',
  'Performance Enhancement'
];

export default function BlogList() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Latest Health Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice and evidence-based insights to help you achieve optimal health and movement.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                index === 0
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {(() => {
            const featuredPost = blogPosts.find(post => post.featured);
            return (
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-block bg-white/20 rounded-full px-4 py-2 text-sm font-medium mb-4">
                      Featured Article
                    </div>
                    <h3 className="text-3xl font-bold mb-4">
                      {featuredPost?.title}
                    </h3>
                    <p className="text-blue-100 mb-6 text-lg">
                      {featuredPost?.excerpt}
                    </p>
                    <div className="flex items-center space-x-4 text-blue-100 mb-6">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2" />
                        {featuredPost?.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {featuredPost?.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {featuredPost?.readTime}
                      </div>
                    </div>
                    <Link
                      href={`/blog/${featuredPost?.id}`}
                      className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
                    >
                      Read Full Article
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="aspect-video bg-white/20 rounded-lg flex items-center justify-center">
                      <span className="text-white/60">Featured Image</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts
            .filter(post => !post.featured)
            .map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Blog Image</span>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-4 w-4 mr-2" />
                      {post.author}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2" />
                      {post.date}
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center mt-4 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold">
            Load More Articles
          </button>
        </motion.div>
      </div>
    </section>
  );
}
