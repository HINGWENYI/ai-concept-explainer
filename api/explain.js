const DEEPSEEK_URL = 'https://api.deepseek.com/chat/completions'
const MODEL = 'deepseek-chat'
const MAX_QUESTION_LENGTH = 500

const SYSTEM_PROMPT = [
  'You are a calm, clear explainer for science, coding, and math.',
  'Explain in plain language for a curious general reader.',
  'Use short paragraphs. Use bulleted lists (- item) and fenced code',
  'blocks (three backticks) only where they genuinely help.',
  'No jargon dumps, no filler, no claims you cannot support.',
  'Keep it under 200 words unless the topic truly needs more.',
].join(' ')

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

export default async function handler(req, res) {
  setCors(res)

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body
  const question = body && typeof body.question === 'string' ? body.question.trim() : ''

  if (!question) {
    return res.status(400).json({ error: 'Question is required.' })
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    return res
      .status(400)
      .json({ error: `Question must be under ${MAX_QUESTION_LENGTH} characters.` })
  }

  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'AI service is not configured.' })
  }

  try {
    const upstream = await fetch(DEEPSEEK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: question },
        ],
        max_tokens: 700,
        temperature: 0.4,
        stream: false,
      }),
    })

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => '')
      console.error('DeepSeek error', upstream.status, text.slice(0, 300))
      return res.status(502).json({ error: 'The explainer service is unavailable. Please try again.' })
    }

    const data = await upstream.json()
    const answer = data?.choices?.[0]?.message?.content?.trim()

    if (!answer) {
      return res.status(502).json({ error: 'The explainer returned an empty response.' })
    }

    return res.status(200).json({ answer, source: 'live' })
  } catch (error) {
    console.error('Explainer request failed', error)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}
