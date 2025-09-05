import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { responseId, rating, feedback, expertName } = await request.json()

    if (!responseId || !rating) {
      return NextResponse.json({ error: 'Response ID and rating are required' }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Save the feedback to your database
    // 2. Update the AI model based on the feedback
    // 3. Notify the system about the validation status
    // 4. Update user metrics and expert performance

    const validRatings = ['approved', 'rejected', 'needs_revision']
    if (!validRatings.includes(rating)) {
      return NextResponse.json({ error: 'Invalid rating' }, { status: 400 })
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock response - in real app, return actual data from database
    const result = {
      id: `feedback_${Date.now()}`,
      responseId,
      rating,
      feedback: feedback || '',
      expertName: expertName || 'Dr. Sarah Chen',
      timestamp: new Date().toISOString(),
      status: 'processed'
    }

    return NextResponse.json(result)

  } catch (error) {
    console.error('Error in expert feedback API:', error)
    return NextResponse.json(
      { error: 'Failed to process feedback' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const expertId = searchParams.get('expertId')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Mock data - in real app, fetch from database
    const mockFeedback = [
      {
        id: '1',
        responseId: 'resp_1',
        rating: 'approved',
        feedback: 'Excellent analysis of market positioning. The recommendations are well-structured and actionable.',
        expertName: 'Dr. Sarah Chen',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        question: 'How should I position my startup in a competitive market?',
        aiResponse: 'Focus on your unique value proposition and target underserved segments...'
      },
      {
        id: '2',
        responseId: 'resp_2',
        rating: 'needs_revision',
        feedback: 'Good foundation but needs more specific examples and case studies.',
        expertName: 'Prof. Michael Rodriguez',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        question: 'What are the key metrics for SaaS growth?',
        aiResponse: 'Key metrics include MRR, CAC, LTV, churn rate...'
      }
    ]

    return NextResponse.json({
      feedback: mockFeedback.slice(0, limit),
      total: mockFeedback.length,
      expertId
    })

  } catch (error) {
    console.error('Error fetching expert feedback:', error)
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    )
  }
}
