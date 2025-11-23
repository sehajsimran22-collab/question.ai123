export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).send('POST only');
    return;
  }
  try {
    const { question } = req.body;
    if (!question) {
      res.status(400).json({ error: 'No question provided' });
      return;
    }
    const key = process.env.OPENAI_API_KEY || process.env.OPENAI_KEY;
    if (!key) {
      res.status(500).json({ error: 'Missing OPENAI_API_KEY in environment' });
      return;
    }

    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful AI tutor.' },
          { role: 'user', content: question }
        ],
        max_tokens: 700
      })
    });

    const json = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json({ error: json });
      return;
    }
    const answer = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || JSON.stringify(json);
    res.status(200).json({ answer });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
}
