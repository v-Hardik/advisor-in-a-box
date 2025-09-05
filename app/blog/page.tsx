'use client'

import { motion } from 'framer-motion'
import { 
  Calendar, 
  User, 
  ArrowRight,
  ArrowLeft,
  Brain,
  TrendingUp,
  Lightbulb,
  Target
} from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Business Advisory: AI Meets Human Expertise",
      excerpt: "How combining artificial intelligence with human expertise is revolutionizing business advisory services and what it means for entrepreneurs.",
      author: "Dr. Sarah Chen",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "AI & Technology",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "5 Key Metrics Every Startup Should Track",
      excerpt: "Discover the essential metrics that successful startups monitor to drive growth and make data-driven decisions.",
      author: "Prof. Michael Rodriguez",
      date: "2024-01-12",
      readTime: "7 min read",
      category: "Startup Strategy",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "Building a Winning Go-to-Market Strategy",
      excerpt: "Learn how to create and execute a go-to-market strategy that positions your product for success in competitive markets.",
      author: "Dr. Emily Johnson",
      date: "2024-01-10",
      readTime: "6 min read",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 4,
      title: "The Art of Customer Validation: Beyond Surveys",
      excerpt: "Explore advanced techniques for validating your business idea and understanding your target market before building your product.",
      author: "Dr. Sarah Chen",
      date: "2024-01-08",
      readTime: "8 min read",
      category: "Product Development",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 5,
      title: "Fundraising Fundamentals: What Investors Really Want",
      excerpt: "Get insider insights on what investors look for in startups and how to prepare for your next funding round.",
      author: "Prof. Michael Rodriguez",
      date: "2024-01-05",
      readTime: "9 min read",
      category: "Fundraising",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop",
      featured: false
    },
    {
      id: 6,
      title: "Scaling Your Team: Hiring for Growth",
      excerpt: "Learn the strategies and best practices for building a high-performing team that can scale with your business.",
      author: "Dr. Emily Johnson",
      date: "2024-01-03",
      readTime: "6 min read",
      category: "Leadership",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop",
      featured: false
    }
  ]

  const categories = [
    { name: "All", count: 6, icon: <Brain className="w-4 h-4" /> },
    { name: "AI & Technology", count: 1, icon: <Lightbulb className="w-4 h-4" /> },
    { name: "Startup Strategy", count: 1, icon: <Target className="w-4 h-4" /> },
    { name: "Marketing", count: 1, icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Product Development", count: 1, icon: <Brain className="w-4 h-4" /> },
    { name: "Fundraising", count: 1, icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Leadership", count: 1, icon: <User className="w-4 h-4" /> }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI & Technology":
        return "bg-blue-100 text-blue-800"
      case "Startup Strategy":
        return "bg-green-100 text-green-800"
      case "Marketing":
        return "bg-purple-100 text-purple-800"
      case "Product Development":
        return "bg-orange-100 text-orange-800"
      case "Fundraising":
        return "bg-pink-100 text-pink-800"
      case "Leadership":
        return "bg-indigo-100 text-indigo-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Advisor in a Box</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Expert Insights</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Stay ahead with the latest insights from our network of business school professors 
                and industry experts.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span className="text-sm text-gray-700">{category.name}</span>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              {blogPosts.filter(post => post.featured).map((post) => (
                <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-2 mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h2>
                    <p className="text-gray-600 mb-6">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                      <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Other Posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.filter(post => !post.featured).map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors text-sm">
                        <span>Read</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
