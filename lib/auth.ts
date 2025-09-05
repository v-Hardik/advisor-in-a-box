import { supabase } from './supabase-client'
import { User, Expert } from './supabase-client'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'customer' | 'expert' | 'admin'
  subscription_tier: 'free' | 'professional' | 'enterprise'
  questions_used: number
  questions_limit: number
}

export interface AuthExpert {
  id: string
  user_id: string
  name: string
  title: string
  institution: string
  specialization: string[]
  rating: number
  total_reviews: number
}

// Sign up a new user
export async function signUp(email: string, password: string, name: string, role: 'customer' | 'expert') {
  try {
    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role
        }
      }
    })

    if (authError) throw authError

    if (authData.user) {
      // Create user profile
      const { data: userData, error: userError } = await supabase
        .from('users')
        .insert({
          id: authData.user.id,
          email,
          name,
          role,
          subscription_tier: 'free',
          questions_used: 0,
          questions_limit: role === 'customer' ? 3 : 1000
        })
        .select()
        .single()

      if (userError) throw userError

      // If expert, create expert profile
      if (role === 'expert') {
        const { error: expertError } = await supabase
          .from('experts')
          .insert({
            user_id: authData.user.id,
            name,
            title: 'Business Expert',
            institution: 'To be updated',
            specialization: [],
            rating: 0,
            total_reviews: 0,
            is_active: true
          })

        if (expertError) throw expertError
      }

      return { user: userData, error: null }
    }

    return { user: null, error: 'No user data returned' }
  } catch (error) {
    return { user: null, error: error.message }
  }
}

// Sign in user
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error

    if (data.user) {
      // Get user profile
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single()

      if (userError) throw userError

      return { user: userData, error: null }
    }

    return { user: null, error: 'No user data returned' }
  } catch (error) {
    return { user: null, error: error.message }
  }
}

// Sign out user
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return { error: null }
  } catch (error) {
    return { error: error.message }
  }
}

// Get current user
export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) throw error
    
    if (user) {
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      if (userError) throw userError
      return { user: userData, error: null }
    }

    return { user: null, error: null }
  } catch (error) {
    return { user: null, error: error.message }
  }
}

// Get expert profile
export async function getExpertProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from('experts')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) throw error
    return { expert: data, error: null }
  } catch (error) {
    return { expert: null, error: error.message }
  }
}

// Update user questions used
export async function updateQuestionsUsed(userId: string, questionsUsed: number) {
  try {
    const { data, error } = await supabase
      .from('users')
      .update({ questions_used: questionsUsed })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return { user: data, error: null }
  } catch (error) {
    return { user: null, error: error.message }
  }
}

// Check if user can ask question
export async function canAskQuestion(userId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('subscription_tier, questions_used, questions_limit')
      .eq('id', userId)
      .single()

    if (error) throw error

    if (data.subscription_tier === 'free') {
      return data.questions_used < data.questions_limit
    }

    return true // Professional/Enterprise users have unlimited questions
  } catch (error) {
    return false
  }
}
