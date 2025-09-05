'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Bot, 
  User, 
  CheckCircle, 
  Clock, 
  Star,
  ArrowLeft,
  Sparkles,
  Brain,
  Users
} from 'lucide-react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { useAuth } from '@/lib/auth-context'
import { createChatSession, saveMessage, getMessages, canAskQuestion, updateQuestionsUsed } from '@/lib/database'
import { useRouter } from 'next/navigation'

interface Message {
  id: string
  content: string
  role: 'user' | 'ai' | 'expert'
  timestamp: Date
  isExpertValidated?: boolean
  confidence?: number
  expertName?: string
}

export default function ChatPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [currentSession, setCurrentSession] = useState<string | null>(null)

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize chat session and load messages
  useEffect(() => {
    if (user && !loading) {
      initializeChat()
    } else if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading])

  const initializeChat = async () => {
    if (!user) return

    try {
      // Create or get existing chat session
      const { session, error } = await createChatSession(user.id, 'New Conversation')
      if (error) throw error

      setCurrentSession(session.id)

      // Load existing messages
      const { messages: existingMessages, error: messagesError } = await getMessages(session.id)
      if (messagesError) throw messagesError

      if (existingMessages && existingMessages.length > 0) {
        setMessages(existingMessages.map(msg => ({
          id: msg.id,
          content: msg.content,
          role: msg.role,
          timestamp: new Date(msg.created_at),
          isExpertValidated: msg.is_expert_validated,
          confidence: msg.confidence_score,
          expertName: msg.expert_name
        })))
      } else {
        // Add welcome message
        const welcomeMessage: Message = {
          id: 'welcome',
          content: `Hello ${user.name}! I'm your AI business advisor, powered by expert validation from top business school professors. You have ${user.questions_limit - user.questions_used} free questions remaining. How can I help you with your business today?`,
          role: 'ai',
          timestamp: new Date(),
          isExpertValidated: false,
          confidence: 0,
          expertName: undefined
        }
        setMessages([welcomeMessage])
      }
    } catch (error) {
      console.error('Error initializing chat:', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || !user || !currentSession) return

    // Check if user can ask question
    const canAsk = await canAskQuestion(user.id)
    if (!canAsk) {
      setShowUpgradeModal(true)
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setIsLoading(true)

    // Save user message to database
    try {
      await saveMessage({
        session_id: currentSession,
        content: currentInput,
        role: 'user',
        is_expert_validated: false,
        confidence_score: 0
      })
    } catch (error) {
      console.error('Error saving user message:', error)
    }

    try {
      // Call the API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: currentInput,
          conversationHistory: messages.slice(-10) // Last 10 messages for context
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        role: 'ai',
        timestamp: new Date(),
        isExpertValidated: data.isExpertValidated,
        confidence: data.confidence,
        expertName: data.expertName
      }
      
      setMessages(prev => [...prev, aiResponse])

      // Save AI response to database
      try {
        await saveMessage({
          session_id: currentSession,
          content: data.response,
          role: 'ai',
          is_expert_validated: data.isExpertValidated,
          confidence_score: data.confidence,
          expert_name: data.expertName
        })

        // Update questions used for free users
        if (user.subscription_tier === 'free') {
          await updateQuestionsUsed(user.id, user.questions_used + 1)
        }
      } catch (error) {
        console.error('Error saving AI response:', error)
      }
    } catch (error) {
      console.error('Error:', error)
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: 'I apologize, but I encountered an error. Please try again.',
        role: 'ai',
        timestamp: new Date(),
        isExpertValidated: false,
        confidence: 0
      }
      setMessages(prev => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  const generateAIResponse = (question: string) => {
    const responses = [
      "Based on your question about business strategy, I recommend focusing on three key areas: market validation, customer acquisition, and operational efficiency. Here's a detailed breakdown...",
      "For your startup, I suggest implementing a lean methodology approach. Start with a minimum viable product (MVP) and iterate based on customer feedback. This reduces risk and accelerates learning...",
      "Your business model shows potential, but I'd recommend diversifying your revenue streams. Consider subscription models, partnerships, or premium services to increase stability...",
      "The market opportunity you've identified is promising. However, I'd suggest conducting thorough competitive analysis and customer interviews before scaling. Here's a framework...",
      "For fundraising, focus on demonstrating traction and clear unit economics. Investors want to see growth potential and a path to profitability. Here are the key metrics to highlight..."
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const getRandomExpert = () => {
    const experts = [
      'Dr. Sarah Chen, Harvard Business School',
      'Prof. Michael Rodriguez, Stanford Graduate School of Business',
      'Dr. Emily Johnson, Wharton School',
      'Prof. David Kim, MIT Sloan',
      'Dr. Lisa Wang, INSEAD'
    ]
    return experts[Math.floor(Math.random() * experts.length)]
  }

  const getMessageIcon = (role: string) => {
    switch (role) {
      case 'user':
        return <User className="w-5 h-5" />
      case 'ai':
        return <Bot className="w-5 h-5" />
      case 'expert':
        return <Users className="w-5 h-5" />
      default:
        return <Bot className="w-5 h-5" />
    }
  }

  const getMessageStyle = (role: string, isExpertValidated?: boolean) => {
    if (role === 'user') {
      return 'chat-bubble chat-bubble-user'
    }
    if (isExpertValidated) {
      return 'chat-bubble chat-bubble-expert'
    }
    return 'chat-bubble chat-bubble-ai'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your advisor...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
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
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Expert Validated</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">Welcome, {user?.name}</span>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  user?.subscription_tier === 'free' 
                    ? 'bg-orange-100 text-orange-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {user?.subscription_tier === 'free' 
                    ? `${user.questions_limit - user.questions_used} questions left`
                    : 'Unlimited'
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 h-[calc(100vh-200px)] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.role === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : message.isExpertValidated 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-600 text-white'
                    }`}>
                      {getMessageIcon(message.role)}
                    </div>
                    <div className="flex flex-col space-y-2">
                      <div className={`${getMessageStyle(message.role, message.isExpertValidated)}`}>
                        {message.role === 'ai' ? (
                          <div className="text-sm leading-relaxed prose prose-sm max-w-none">
                            <ReactMarkdown>{message.content}</ReactMarkdown>
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        )}
                      </div>
                      <div className={`flex items-center space-x-2 text-xs text-gray-500 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <span>{message.timestamp.toLocaleTimeString()}</span>
                        {message.isExpertValidated && (
                          <div className="flex items-center space-x-1 text-green-600">
                            <CheckCircle className="w-3 h-3" />
                            <span>Expert Validated</span>
                          </div>
                        )}
                        {message.confidence && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-500" />
                            <span>{message.confidence}% confidence</span>
                          </div>
                        )}
                      </div>
                      {message.expertName && message.isExpertValidated && (
                        <div className="text-xs text-gray-600 italic">
                          Validated by: {message.expertName}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-gray-100 p-4 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <div className="border-t border-gray-200 p-6">
            <form onSubmit={handleSubmit} className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about your business..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Sparkles className="w-5 h-5 text-gray-400" />
                </div>
              </div>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            <div className="mt-3 text-center">
              <p className="text-xs text-gray-500">
                Your questions are validated by top business school professors
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Info */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 max-w-xs">
          <h3 className="font-semibold text-gray-900 mb-4">Expert Network</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">50+ Experts</div>
                <div className="text-xs text-gray-500">Top business schools</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">95% Accuracy</div>
                <div className="text-xs text-gray-500">Expert validated</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">24/7 Available</div>
                <div className="text-xs text-gray-500">Instant responses</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upgrade to Continue</h2>
              <p className="text-gray-600 mb-6">
                You've used all your free questions! Upgrade to get unlimited expert-validated business advice.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Professional Plan</h3>
                  <div className="text-2xl font-bold text-blue-600 mb-2">$9.99<span className="text-sm text-gray-500">/month</span></div>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Unlimited questions</li>
                    <li>• Priority expert validation</li>
                    <li>• Advanced analytics</li>
                    <li>• Email support</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => {
                    window.location.href = '/payment'
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:shadow-lg transition-all"
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
