import { useState } from 'react';
import { Play } from 'lucide-react';

const Blog = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Your Birth Chart',
      excerpt: 'Learn how to read and interpret your birth chart for better self-understanding.',
      category: 'Astrology Basics',
      date: 'October 1, 2025',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 2,
      title: 'The Power of Gemstones in Astrology',
      excerpt: 'Discover how different gemstones can influence your planetary energies.',
      category: 'Gemstones',
      date: 'September 25, 2025',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1564399580075-5dfe19c205f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFydCUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D'
    },
    {
      id: 3,
      title: 'Moon Phases and Their Meanings',
      excerpt: 'How the different phases of the moon affect your daily life and decisions.',
      category: 'Lunar Cycles',
      date: 'September 18, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1569084024058-1632922a4e1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFydCUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D'
    },
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Astrology Blog</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore the mysteries of the cosmos and discover how the stars influence our lives.
        </p>
        <div className="w-20 h-1 bg-[#772834] mx-auto mt-4"></div>
      </div>

      {/* Video Section - Coming Soon */}
      <div className="max-w-6xl mx-auto mb-16 p-8 bg-gray-50 rounded-xl shadow-sm">
        <div className="text-center">
          <div className="w-16 h-16 bg-[#772834] rounded-full flex items-center justify-center mx-auto mb-6">
            <Play className="h-8 w-8 text-white ml-1" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Astrology Videos Coming Soon</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We're working on bringing you insightful astrology videos to help you understand the cosmic influences in your life.
            Stay tuned for updates!
          </p>
          <button className="bg-[#772834] text-white font-medium py-2 px-6 rounded-full hover:bg-[#5e1f2a] transition-colors">
            Notify Me When Live
          </button>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-6xl mx-auto">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              activeTab === 'all' 
                ? 'bg-[#772834] text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Articles
          </button>
          {['Astrology Basics', 'Gemstones', 'Lunar Cycles', 'Planetary Transits'].map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category.toLowerCase())}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                activeTab === category.toLowerCase()
                  ? 'bg-[#772834] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <article key={post.id} className="group">
              <div className="overflow-hidden rounded-lg mb-4">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span>{post.category}</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#772834] transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <button className="text-[#772834] font-medium hover:underline">
                Read More →
              </button>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-white border border-gray-300 text-gray-700 font-medium py-2 px-6 rounded-full hover:bg-gray-50 transition-colors">
            Load More Articles
          </button>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="max-w-4xl mx-auto mt-20 p-8 bg-gradient-to-r from-[#f9f0f0] to-[#f0e9f9] rounded-xl text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Stay Updated with Astro Insights</h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Subscribe to our newsletter for weekly astrology updates, cosmic tips, and exclusive content.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#772834] focus:border-transparent"
          />
          <button className="bg-[#772834] text-white font-medium py-2 px-6 rounded-full hover:bg-[#5e1f2a] transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;