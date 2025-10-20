import React, { useState } from 'react';
import { 
  Calendar, 
  User, 
  Tag, 
  Search, 
  Filter,
  Clock,
  Eye,
  Share2
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getNewsPosts, getFeaturedPosts } from '../data/newsData';
import { NewsPost } from '../types';
import { motion } from 'framer-motion';

export function News() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);

  const categories = [
    { value: 'all', label: 'All', labelAm: 'ሁሉም' },
    { value: 'news', label: 'News', labelAm: 'ዜናዎች' },
    { value: 'event', label: 'Events', labelAm: 'ዝግጅቶች' },
    { value: 'announcement', label: 'Announcements', labelAm: 'ማስታወቂያዎች' }
  ];

  const featuredPosts = getFeaturedPosts();
  const allPosts = getNewsPosts(selectedCategory === 'all' ? undefined : selectedCategory);
  
  const filteredPosts = allPosts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.titleAm.includes(searchTerm) ||
    post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.descriptionAm.includes(searchTerm)
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'news': return 'bg-blue-100 text-blue-800';
      case 'event': return 'bg-green-100 text-green-800';
      case 'announcement': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'news': return language === 'am' ? 'ዜና' : 'News';
      case 'event': return language === 'am' ? 'ዝግጅት' : 'Event';
      case 'announcement': return language === 'am' ? 'ማስታወቂያ' : 'Announcement';
      default: return category;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${language === 'am' ? 'font-ethiopic' : ''}`}>
              {language === 'am' ? 'ዜናዎች እና ዝግጅቶች' : 'News & Events'}
            </h1>
            <p className={`text-xl text-blue-100 max-w-3xl mx-auto ${language === 'am' ? 'font-ethiopic' : ''}`}>
              {language === 'am' 
                ? 'የተማሪዎች ማህበር ዜናዎች፣ ዝግጅቶች እና ማስታወቂያዎች' 
                : 'Stay updated with the latest news, events, and announcements from the Student Union'}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="mb-12">
            <h2 className={`text-2xl font-bold text-gray-900 mb-6 ${language === 'am' ? 'font-ethiopic' : ''}`}>
              {language === 'am' ? 'ዋና ዜናዎች' : 'Featured Stories'}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer ${
                    index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                  }`}
                  onClick={() => setSelectedPost(post)}
                >
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      className={`w-full object-cover rounded-t-xl ${
                        index === 0 ? 'h-64 lg:h-80' : 'h-48'
                      }`}
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                        {getCategoryLabel(post.category)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {post.publishedAt?.toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? post.titleAm : post.title}
                    </h3>
                    <p className={`text-gray-600 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? post.descriptionAm : post.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'am' ? 'ዜናዎችን ይፈልጉ...' : 'Search news...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {language === 'am' ? category.labelAm : category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* All Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                    {getCategoryLabel(post.category)}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.publishedAt?.toLocaleDateString()}
                  </div>
                </div>
                
                <h3 className={`text-lg font-semibold text-gray-900 mb-2 line-clamp-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                  {language === 'am' ? post.titleAm : post.title}
                </h3>
                
                <p className={`text-gray-600 text-sm mb-4 line-clamp-3 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                  {language === 'am' ? post.descriptionAm : post.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="w-4 h-4 mr-1" />
                    {post.authorName}
                  </div>
                  <button className={`text-blue-600 hover:text-blue-700 text-sm font-medium ${language === 'am' ? 'font-ethiopic' : ''}`}>
                    {language === 'am' ? 'ተጨማሪ ያንብቡ' : 'Read More'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className={`text-lg font-medium text-gray-900 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
              {language === 'am' ? 'ምንም ዜና አልተገኘም' : 'No news found'}
            </h3>
            <p className={`text-gray-600 ${language === 'am' ? 'font-ethiopic' : ''}`}>
              {language === 'am' ? 'የፍለጋ መስፈርቶችዎን ይቀይሩ' : 'Try adjusting your search criteria'}
            </p>
          </div>
        )}
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative">
              {selectedPost.image && (
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
              )}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center space-x-4 mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedPost.category)}`}>
                  {getCategoryLabel(selectedPost.category)}
                </span>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-1" />
                  {selectedPost.publishedAt?.toLocaleDateString()}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <User className="w-4 h-4 mr-1" />
                  {selectedPost.authorName}
                </div>
              </div>

              <h1 className={`text-3xl font-bold text-gray-900 mb-4 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                {language === 'am' ? selectedPost.titleAm : selectedPost.title}
              </h1>

              <p className={`text-xl text-gray-600 mb-6 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                {language === 'am' ? selectedPost.descriptionAm : selectedPost.description}
              </p>

              <div className={`prose max-w-none ${language === 'am' ? 'font-ethiopic' : ''}`}>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {language === 'am' ? selectedPost.contentAm : selectedPost.content}
                </p>
              </div>

              {selectedPost.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Tag className="w-4 h-4 text-gray-400" />
                    <span className={`text-sm font-medium text-gray-700 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'መለያዎች:' : 'Tags:'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.map((tag, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button className={`flex items-center space-x-2 text-blue-600 hover:text-blue-700 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                    <Share2 className="w-4 h-4" />
                    <span>{language === 'am' ? 'አጋራ' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}