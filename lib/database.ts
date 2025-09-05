import { supabase } from './supabase-client'
import { ChatSession, Message, ExpertFeedback, PendingReview } from './supabase-client'

// Chat Session Management
export async function createChatSession(userId: string, title: string) {
  try {
    const { data, error } = await supabase
      .from('chat_sessions')
      .insert({
        user_id: userId,
        title
      })
      .select()
      .single()

    if (error) throw error
    return { session: data, error: null }
  } catch (error) {
    return { session: null, error: error.message }
  }
}

export async function getChatSessions(userId: string) {
  try {
    const { data, error } = await supabase
      .from('chat_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return { sessions: data, error: null }
  } catch (error) {
    return { sessions: null, error: error.message }
  }
}

// Message Management
export async function saveMessage(message: Omit<Message, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase
      .from('messages')
      .insert(message)
      .select()
      .single()

    if (error) throw error
    return { message: data, error: null }
  } catch (error) {
    return { message: null, error: error.message }
  }
}

export async function getMessages(sessionId: string) {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })

    if (error) throw error
    return { messages: data, error: null }
  } catch (error) {
    return { messages: null, error: error.message }
  }
}

// Expert Feedback Management
export async function saveExpertFeedback(feedback: Omit<ExpertFeedback, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase
      .from('expert_feedback')
      .insert(feedback)
      .select()
      .single()

    if (error) throw error
    return { feedback: data, error: null }
  } catch (error) {
    return { feedback: null, error: error.message }
  }
}

export async function getExpertFeedback(expertId: string, limit: number = 10) {
  try {
    const { data, error } = await supabase
      .from('expert_feedback')
      .select(`
        *,
        messages!inner(
          content,
          role,
          session_id,
          chat_sessions!inner(title)
        )
      `)
      .eq('expert_id', expertId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return { feedback: data, error: null }
  } catch (error) {
    return { feedback: null, error: error.message }
  }
}

// Pending Reviews Management
export async function createPendingReview(review: Omit<PendingReview, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data, error } = await supabase
      .from('pending_reviews')
      .insert(review)
      .select()
      .single()

    if (error) throw error
    return { review: data, error: null }
  } catch (error) {
    return { review: null, error: error.message }
  }
}

export async function getPendingReviews(expertId?: string) {
  try {
    let query = supabase
      .from('pending_reviews')
      .select(`
        *,
        messages!inner(
          content,
          role,
          session_id,
          chat_sessions!inner(
            title,
            users!inner(name, email)
          )
        )
      `)
      .eq('status', 'pending')
      .order('priority', { ascending: false })
      .order('created_at', { ascending: true })

    if (expertId) {
      query = query.or(`assigned_expert_id.is.null,assigned_expert_id.eq.${expertId}`)
    }

    const { data, error } = await query

    if (error) throw error
    return { reviews: data, error: null }
  } catch (error) {
    return { reviews: null, error: error.message }
  }
}

export async function updatePendingReview(reviewId: string, updates: Partial<PendingReview>) {
  try {
    const { data, error } = await supabase
      .from('pending_reviews')
      .update(updates)
      .eq('id', reviewId)
      .select()
      .single()

    if (error) throw error
    return { review: data, error: null }
  } catch (error) {
    return { review: null, error: error.message }
  }
}

// Analytics
export async function getAnalytics(userId?: string) {
  try {
    const queries = []

    // Total messages
    let messagesQuery = supabase
      .from('messages')
      .select('id', { count: 'exact' })
    
    if (userId) {
      messagesQuery = messagesQuery.eq('session_id', supabase
        .from('chat_sessions')
        .select('id')
        .eq('user_id', userId)
      )
    }
    
    queries.push(messagesQuery)

    // Expert validated messages
    let validatedQuery = supabase
      .from('messages')
      .select('id', { count: 'exact' })
      .eq('is_expert_validated', true)
    
    if (userId) {
      validatedQuery = validatedQuery.eq('session_id', supabase
        .from('chat_sessions')
        .select('id')
        .eq('user_id', userId)
      )
    }
    
    queries.push(validatedQuery)

    // Pending reviews
    const pendingQuery = supabase
      .from('pending_reviews')
      .select('id', { count: 'exact' })
      .eq('status', 'pending')
    
    queries.push(pendingQuery)

    const results = await Promise.all(queries)
    
    return {
      totalMessages: results[0].count || 0,
      expertValidatedMessages: results[1].count || 0,
      pendingReviews: results[2].count || 0,
      error: null
    }
  } catch (error) {
    return {
      totalMessages: 0,
      expertValidatedMessages: 0,
      pendingReviews: 0,
      error: error.message
    }
  }
}
