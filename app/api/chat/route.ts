import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      // Return mock response for development
      const mockResponses = [
        "Based on your business question, I recommend focusing on three key areas: market validation, customer acquisition, and operational efficiency. Here's a detailed breakdown:\n\n**Market Validation**\n• Conduct customer interviews to understand pain points\n• Test your value proposition with target audience\n• Analyze competitor landscape and positioning\n\n**Customer Acquisition**\n• Develop a multi-channel marketing strategy\n• Focus on channels where your customers are active\n• Measure and optimize conversion rates\n\n**Operational Efficiency**\n• Streamline core business processes\n• Implement key performance indicators (KPIs)\n• Build scalable systems for growth",
        "For your startup strategy, I suggest implementing a lean methodology approach:\n\n**1. Build MVP First**\n• Start with core features only\n• Test with early adopters\n• Iterate based on feedback\n\n**2. Validate Assumptions**\n• Test your business model hypotheses\n• Measure key metrics\n• Pivot if necessary\n\n**3. Scale Gradually**\n• Focus on product-market fit\n• Build sustainable growth channels\n• Maintain quality as you grow",
        "Your business model shows potential, but I'd recommend diversifying your revenue streams:\n\n**Revenue Diversification Strategy**\n• **Primary Revenue**: Core product/service\n• **Secondary Revenue**: Premium features or services\n• **Tertiary Revenue**: Partnerships and affiliates\n\n**Implementation Steps**\n1. Analyze your current revenue sources\n2. Identify complementary opportunities\n3. Test new revenue streams with small experiments\n4. Scale successful models\n\nThis approach reduces risk and increases long-term stability."
      ]
      
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      
      return NextResponse.json({
        response: randomResponse,
        isExpertValidated: Math.random() > 0.2, // 80% chance
        confidence: Math.floor(Math.random() * 15) + 85, // 85-99%
        expertName: Math.random() > 0.2 ? 'Dr. Sarah Chen, Harvard Business School' : null,
        timestamp: new Date().toISOString(),
        note: 'Mock response - Add OPENAI_API_KEY to .env.local for real AI responses'
      })
    }

    // Create conversation context for business advisory
    const systemPrompt = `You are an expert business advisor with deep knowledge in entrepreneurship, startup strategy, business development, and management. You provide practical, actionable advice to entrepreneurs and business owners.

Key areas of expertise:
- Business strategy and planning
- Market analysis and competitive positioning
- Financial planning and fundraising
- Marketing and customer acquisition
- Operations and scaling
- Legal and regulatory considerations
- Team building and leadership

Guidelines:
1. Provide specific, actionable advice
2. Use real-world examples when relevant
3. Consider different business stages (idea, MVP, growth, scale)
4. Be practical and implementation-focused
5. Acknowledge limitations and suggest when to consult specialists
6. Keep responses concise but comprehensive
7. Use a professional yet approachable tone
8. FORMAT YOUR RESPONSE WITH PROPER STRUCTURE:
   - Use **bold** for main headings
   - Use bullet points (•) for lists
   - Use numbered lists (1., 2., 3.) for steps
   - Add line breaks between sections
   - Use clear, scannable formatting

Remember: Your advice will be reviewed by top business school professors, so maintain high quality and accuracy.`

    // Build conversation history
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ]

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages as any,
      max_tokens: 1000,
      temperature: 0.7,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    })

    const aiResponse = completion.choices[0]?.message?.content || 'I apologize, but I was unable to generate a response. Please try again.'

    // Simulate expert validation (in real app, this would be handled by the expert dashboard)
    // For demo purposes, let's make it more consistent
    const isExpertValidated = Math.random() > 0.2 // 80% chance of expert validation
    const confidence = isExpertValidated ? Math.floor(Math.random() * 15) + 85 : Math.floor(Math.random() * 20) + 60 // 85-99% if validated, 60-79% if not

    const experts = [
      'Dr. Sarah Chen, Harvard Business School',
      'Prof. Michael Rodriguez, Stanford Graduate School of Business',
      'Dr. Emily Johnson, Wharton School',
      'Prof. David Kim, MIT Sloan',
      'Dr. Lisa Wang, INSEAD'
    ]

    const expertName = isExpertValidated ? experts[Math.floor(Math.random() * experts.length)] : null

    return NextResponse.json({
      response: aiResponse,
      isExpertValidated,
      confidence,
      expertName,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
