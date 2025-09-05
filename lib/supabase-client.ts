import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'expert' | 'admin'
  subscription_tier: 'free' | 'professional' | 'enterprise'
  questions_used: number
  questions_limit: number
  created_at: string
  updated_at: string
}

export interface Expert {
  id: string
  user_id: string
  name: string
  title: string
  institution: string
  specialization: string[]
  bio?: string
  rating: number
  total_reviews: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ChatSession {
  id: string
  user_id: string
  title: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  session_id: string
  content: string
  role: 'user' | 'ai' | 'expert'
  is_expert_validated: boolean
  confidence_score: number
  expert_name?: string
  created_at: string
}

export interface ExpertFeedback {
  id: string
  message_id: string
  expert_id: string
  rating: 'approved' | 'rejected' | 'needs_revision'
  feedback?: string
  created_at: string
}

export interface PendingReview {
  id: string
  message_id: string
  question: string
  ai_response: string
  confidence_score: number
  category?: string
  priority: 'high' | 'medium' | 'low'
  assigned_expert_id?: string
  status: 'pending' | 'in_review' | 'completed'
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id?: string
  stripe_subscription_id?: string
  status?: string
  current_period_start?: string
  current_period_end?: string
  created_at: string
  updated_at: string
}
