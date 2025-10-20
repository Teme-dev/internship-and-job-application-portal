import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Save, 
  X,
  Upload,
  Calendar,
  Tag,
  User
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockNewsPosts } from '../data/newsData';
import { NewsPost } from '../types';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export function AdminNews() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [posts, setPosts] = useState(mockNewsPosts);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<NewsPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [formData, setFormData] = useState({
    title: '',
    titleAm: '',
    description: '',
    descriptionAm: '',
    content: '',
    contentAm: '',
    category: 'news' as 'news' | 'event' | 'announcement',
    image: '',
    tags: '',
    featured: false,
    status: 'draft' as 'draft' | 'published'
  });

  const categories = [
    { value: 'all', label: 'All Posts', labelAm: 'ሁሉም ፖስቶች' },
    { value: 'news', label: 'News', labelAm: 'ዜናዎች' },
    { value: 'event', label: 'Events', labelAm: 'ዝግጅቶች' },
    { value: 'announcement', label: 'Announcements', labelAm: 'ማስታወቂያዎች' }
  ];

  const filteredPosts = posts.filter(post => 
    selectedCategory === 'all' || post.category === selectedCategory
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.content) {
      toast.error(language === 'am' ? 'እባክዎ ሁሉንም አስፈላጊ መስኮች ይሙሉ' : 'Please fill all required fields');
      return;
    }

    const now = new Date();
    const postData: NewsPost = {
      id: editingPost?.id || `post-${Date.now()}`,
      title: formData.title,
      titleAm: formData.titleAm || formData.title,
      description: formData.description,
      descriptionAm: formData.descriptionAm || formData.description,
      content: formData.content,
      contentAm: formData.contentAm || formData.content,
      image: formData.image || undefined,
      category: formData.category,
      status: formData.status,
      publishedAt: formData.status === 'published' ? now : undefined,
      createdAt: editingPost?.createdAt || now,
      updatedAt: now,
      authorId: user?.id || 'admin',
      authorName: user?.name || 'Admin',
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      featured: formData.featured
    };

    if (editingPost) {
      setPosts(prev => prev.map(post => post.id === editingPost.id ? postData : post));
      toast.success(language === 'am' ? 'ፖስት ተዘምኗል' : 'Post updated successfully');
    } else {
      setPosts(prev => [postData, ...prev]);
      toast.success(language === 'am' ? 'አዲስ ፖስት ተፈጠረ' : 'New post created successfully');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      titleAm: '',
      description: '',
      descriptionAm: '',
      content: '',
      contentAm: '',
      category: 'news',
      image: '',
      tags: '',
      featured: false,
      status: 'draft'
    });
    setEditingPost(null);
    setShowEditor(false);
  };

  const handleEdit = (post: NewsPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      titleAm: post.titleAm,
      description: post.description,
      descriptionAm: post.descriptionAm,
      content: post.content,
      contentAm: post.contentAm,
      category: post.category,
      image: post.image || '',
      tags: post.tags.join(', '),
      featured: post.featured,
      status: post.status
    });
    setShowEditor(true);
  };

  const handleDelete = (postId: string) => {
    if (window.confirm(language === 'am' ? 'ይህንን ፖስት መሰረዝ ይፈልጋሉ?' : 'Are you sure you want to delete this post?')) {
      setPosts(prev => prev.filter(post => post.id !== postId));
      toast.success(language === 'am' ? 'ፖስት ተሰርዟል' : 'Post deleted successfully');
    }
  };

  const togglePublishStatus = (post: NewsPost) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    const updatedPost = {
      ...post,
      status: newStatus,
      publishedAt: newStatus === 'published' ? new Date() : undefined,
      updatedAt: new Date()
    };
    
    setPosts(prev => prev.map(p => p.id === post.id ? updatedPost : p));
    toast.success(
      language === 'am' 
        ? `ፖስት ${newStatus === 'published' ? 'ታትሟል' : 'ረቂቅ ሆኗል'}` 
        : `Post ${newStatus === 'published' ? 'published' : 'saved as draft'}`
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'news': return 'bg-blue-100 text-blue-800';
      case 'event': return 'bg-green-100 text-green-800';
      case 'announcement': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className={`${language === 'am' ? 'font-ethiopic' : ''}`}>
          <h1 className="text-2xl font-bold text-gray-900">
            {language === 'am' ? 'ዜናዎች እና ዝግጅቶች አስተዳደር' : 'News & Events Management'}
          </h1>
          <p className="text-gray-600 mt-1">
            {language === 'am' 
              ? 'ዜናዎችን፣ ዝግጅቶችን እና ማስታወቂያዎችን ይፍጠሩ እና ያስተዳድሩ' 
              : 'Create and manage news, events, and announcements'}
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowEditor(true)}
          className={`mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors ${language === 'am' ? 'font-ethiopic' : ''}`}
        >
          <Plus className="w-4 h-4 inline mr-2" />
          {language === 'am' ? 'አዲስ ፖስት' : 'New Post'}
        </motion.button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <label className={`text-sm font-medium text-gray-700 ${language === 'am' ? 'font-ethiopic' : ''}`}>
            {language === 'am' ? 'ምድብ:' : 'Category:'}
          </label>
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

      {/* Posts List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6">
          <h2 className={`text-lg font-semibold text-gray-900 mb-4 ${language === 'am' ? 'font-ethiopic' : ''}`}>
            {language === 'am' ? 'ሁሉም ፖስቶች' : 'All Posts'}
          </h2>
          
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className={`text-lg font-semibold text-gray-900 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                        {language === 'am' ? post.titleAm : post.title}
                      </h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                      {post.featured && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          {language === 'am' ? 'ዋና' : 'Featured'}
                        </span>
                      )}
                    </div>
                    
                    <p className={`text-gray-600 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? post.descriptionAm : post.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{post.authorName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.updatedAt.toLocaleDateString()}</span>
                      </div>
                      {post.tags.length > 0 && (
                        <div className="flex items-center space-x-1">
                          <Tag className="w-4 h-4" />
                          <span>{post.tags.slice(0, 2).join(', ')}</span>
                          {post.tags.length > 2 && <span>+{post.tags.length - 2}</span>}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => togglePublishStatus(post)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        post.status === 'published'
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      } ${language === 'am' ? 'font-ethiopic' : ''}`}
                    >
                      {post.status === 'published' 
                        ? (language === 'am' ? 'ረቂቅ አድርግ' : 'Unpublish')
                        : (language === 'am' ? 'አትም' : 'Publish')
                      }
                    </button>
                    
                    <button
                      onClick={() => handleEdit(post)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Post Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-xl font-bold text-gray-900 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                  {editingPost 
                    ? (language === 'am' ? 'ፖስት አርትዕ' : 'Edit Post')
                    : (language === 'am' ? 'አዲስ ፖስት ፍጠር' : 'Create New Post')
                  }
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ርዕስ (እንግሊዝኛ)' : 'Title (English)'} *
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ርዕስ (አማርኛ)' : 'Title (Amharic)'}
                    </label>
                    <input
                      type="text"
                      name="titleAm"
                      value={formData.titleAm}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-ethiopic"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'መግለጫ (እንግሊዝኛ)' : 'Description (English)'} *
                    </label>
                    <textarea
                      name="description"
                      required
                      rows={3}
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'መግለጫ (አማርኛ)' : 'Description (Amharic)'}
                    </label>
                    <textarea
                      name="descriptionAm"
                      rows={3}
                      value={formData.descriptionAm}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-ethiopic"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ይዘት (እንግሊዝኛ)' : 'Content (English)'} *
                    </label>
                    <textarea
                      name="content"
                      required
                      rows={8}
                      value={formData.content}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ይዘት (አማርኛ)' : 'Content (Amharic)'}
                    </label>
                    <textarea
                      name="contentAm"
                      rows={8}
                      value={formData.contentAm}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-ethiopic"
                    />
                  </div>
                </div>

                {/* Meta Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ምድብ' : 'Category'}
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="news">{language === 'am' ? 'ዜና' : 'News'}</option>
                      <option value="event">{language === 'am' ? 'ዝግጅት' : 'Event'}</option>
                      <option value="announcement">{language === 'am' ? 'ማስታወቂያ' : 'Announcement'}</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'ሁኔታ' : 'Status'}
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="draft">{language === 'am' ? 'ረቂቅ' : 'Draft'}</option>
                      <option value="published">{language === 'am' ? 'ታትሟል' : 'Published'}</option>
                    </select>
                  </div>

                  <div className="flex items-center">
                    <label className={`flex items-center space-x-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {language === 'am' ? 'ዋና ፖስት' : 'Featured Post'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Image and Tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'የምስል URL' : 'Image URL'}
                    </label>
                    <input
                      type="url"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'am' ? 'font-ethiopic' : ''}`}>
                      {language === 'am' ? 'መለያዎች (በኮማ የተለዩ)' : 'Tags (comma separated)'}
                    </label>
                    <input
                      type="text"
                      name="tags"
                      value={formData.tags}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex space-x-3 pt-6">
                  <button
                    type="button"
                    onClick={resetForm}
                    className={`flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors ${language === 'am' ? 'font-ethiopic' : ''}`}
                  >
                    {language === 'am' ? 'ሰርዝ' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className={`flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors ${language === 'am' ? 'font-ethiopic' : ''}`}
                  >
                    <Save className="w-4 h-4 inline mr-2" />
                    {editingPost 
                      ? (language === 'am' ? 'ዘምን' : 'Update')
                      : (language === 'am' ? 'ፍጠር' : 'Create')
                    }
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}