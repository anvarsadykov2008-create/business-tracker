import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'Ты опытный бизнес-аналитик. Анализируй данные и давай конкретные практические советы на русском языке кратко, структурированно, с эмодзи.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error?.message || 'Ошибка Groq API')
    }

    return NextResponse.json({ 
      insight: data.choices[0].message.content 
    })
  } catch (error: any) {
    console.error('Groq Error:', error)
    return NextResponse.json({ 
      insight: `❌ Ошибка AI: ${error.message}. Проверьте GROQ_API_KEY в .env.local` 
    }, { status: 500 })
  }
}
