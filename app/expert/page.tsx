'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Star,
  MessageCircle,
  TrendingUp,
  Users,
  Brain,
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
  Edit3,
  Save
} from 'lucide-react'
import Link from 'next/link'

interface PendingResponse {
  id: string
  question: string
  aiResponse: string
  timestamp: Date
  confidence: number
  category: string
  priority: 'high' | 'medium' | 'low'
}

interface ExpertFeedback {
  id: string
  responseId: string
  rating: 'approved' | 'rejected' | 'needs_revision'
  feedback: string
  expertName: string
  timestamp: Date
}

export default function ExpertDashboard() {
  // Mock expert authentication - in real app, this would come from auth
  const [expert, setExpert] = useState({
    id: '1',
    name: 'Dr. Sarah Chen',
    email: 'expert@example.com',
    institution: 'Harvard Business School',
    specialization: ['Startup Strategy', 'Venture Capital'],
    isAuthenticated: true
  })

  const [pendingResponses, setPendingResponses] = useState<PendingResponse[]>([
    {
      id: '1',
      question: 'How should I structure my startup\'s equity distribution among co-founders?',
      aiResponse: 'For equity distribution among co-founders, consider these key factors: 1) Contribution and commitment level, 2) Skills and expertise brought to the table, 3) Risk taken and opportunity cost, 4) Future responsibilities. A common approach is to use a vesting schedule over 4 years with a 1-year cliff. Consider equal splits for true co-founders, or weighted splits based on contribution. Always document everything legally and consider future funding rounds.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      confidence: 87,
      category: 'Legal & Finance',
      priority: 'high'
    },
    {
      id: '2',
      question: 'What are the best strategies for customer acquisition in B2B SaaS?',
      aiResponse: 'B2B SaaS customer acquisition strategies include: 1) Content marketing and SEO for inbound leads, 2) Account-based marketing (ABM) for targeted outreach, 3) Product-led growth through freemium models, 4) Partner channel development, 5) Referral programs, 6) Trade shows and events. Focus on your ideal customer profile (ICP) and measure customer acquisition cost (CAC) vs lifetime value (LTV).',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      confidence: 92,
      category: 'Marketing & Sales',
      priority: 'medium'
    },
    {
      id: '3',
      question: 'How do I validate my business idea before building an MVP?',
      aiResponse: 'To validate your business idea: 1) Conduct customer interviews to understand pain points, 2) Create a landing page to test demand, 3) Build a simple prototype or mockup, 4) Run surveys and market research, 5) Analyze competitors and market size, 6) Test pricing with potential customers, 7) Look for early adopters and beta users. Focus on problem-solution fit before product-market fit.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      confidence: 89,
      category: 'Strategy & Planning',
      priority: 'medium'
    }
  ])

  const [selectedResponse, setSelectedResponse] = useState<PendingResponse | null>(null)
  const [feedback, setFeedback] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFeedback = async (responseId: string, rating: 'approved' | 'rejected' | 'needs_revision') => {
    if (!selectedResponse) return
    
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/expert-feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          responseId: selectedResponse.id,
          rating,
          feedback,
          expertName: expert.name
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit feedback')
      }

      // Remove the response from pending list
      setPendingResponses(prev => prev.filter(r => r.id !== responseId))
      setSelectedResponse(null)
      setFeedback('')
      
      // Show success message
      alert('Feedback submitted successfully!')
      
    } catch (error) {
      console.error('Error submitting feedback:', error)
      alert('Failed to submit feedback. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Legal & Finance':
        return 'bg-blue-100 text-blue-800'
      case 'Marketing & Sales':
        return 'bg-purple-100 text-purple-800'
      case 'Strategy & Planning':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Expert Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, <span className="font-semibold text-gray-900">{expert.name}</span>
              </div>
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {expert.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">{pendingResponses.length}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Approved Today</p>
                  <p className="text-2xl font-bold text-green-600">24</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg. Rating</p>
                  <p className="text-2xl font-bold text-blue-600">4.8</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Response Time</p>
                  <p className="text-2xl font-bold text-purple-600">2.3h</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Pending Responses List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Pending Reviews</h2>
                <p className="text-sm text-gray-600 mt-1">Review and validate AI responses</p>
              </div>
              <div className="divide-y divide-gray-200">
                <AnimatePresence>
                  {pendingResponses.map((response) => (
                    <motion.div
                      key={response.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedResponse?.id === response.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                      }`}
                      onClick={() => setSelectedResponse(response)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(response.priority)}`}>
                              {response.priority}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(response.category)}`}>
                              {response.category}
                            </span>
                          </div>
                          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                            {response.question}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                            {response.aiResponse}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{response.timestamp.toLocaleString()}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Brain className="w-3 h-3" />
                              <span>{response.confidence}% confidence</span>
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-gray-600" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Review Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 sticky top-24">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Review Response</h3>
                <p className="text-sm text-gray-600 mt-1">Provide expert feedback</p>
              </div>
              
              {selectedResponse ? (
                <div className="p-6">
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Question:</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {selectedResponse.question}
                    </p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">AI Response:</h4>
                    <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                      {selectedResponse.aiResponse}
                    </p>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expert Feedback:
                    </label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Add your expert feedback here..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={4}
                    />
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => handleFeedback(selectedResponse.id, 'approved')}
                      disabled={isSubmitting}
                      className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                    
                    <button
                      onClick={() => handleFeedback(selectedResponse.id, 'needs_revision')}
                      disabled={isSubmitting}
                      className="w-full bg-yellow-600 text-white py-2 px-4 rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Needs Revision</span>
                    </button>
                    
                    <button
                      onClick={() => handleFeedback(selectedResponse.id, 'rejected')}
                      disabled={isSubmitting}
                      className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      <ThumbsDown className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">Select a response to review</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
