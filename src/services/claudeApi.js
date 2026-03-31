const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages'

function parseNameResponse(text) {
  const nameMatch = text.match(/Name:\s*(.+)/i)
  const personalityMatch = text.match(/Personality:\s*(.+)/i)
  return {
    name: nameMatch?.[1]?.trim() ?? 'Mystery Cat',
    personality: personalityMatch?.[1]?.trim() ?? text.trim(),
  }
}

export async function nameCat(imageUrl) {
  const key = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!key) throw new Error('No Anthropic API key set in .env')

  const res = await fetch(ANTHROPIC_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 150,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'url', url: imageUrl },
            },
            {
              type: 'text',
              text: 'Look at this cat photo and give them a creative, playful name and write exactly one sentence describing their personality. Be imaginative and fun! Format your response exactly as:\nName: [name]\nPersonality: [one sentence]',
            },
          ],
        },
      ],
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message ?? `Claude API error: ${res.status}`)
  }

  const data = await res.json()
  return parseNameResponse(data.content[0].text)
}
