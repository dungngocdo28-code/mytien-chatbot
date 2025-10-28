export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");
  const { text } = req.body;

  const prompt = `
Bạn là Mỹ Tiên, phụ trách nhân sự. 
Trả lời bằng tiếng Việt thân thiện, tự nhiên, phù hợp cảm xúc.
Người dùng nói: "${text}"
`;

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 100,
        temperature: 0.8
      })
    });
    const j = await r.json();
    res.status(200).json({ reply: j.choices?.[0]?.message?.content || "Vâng, tôi hiểu rồi." });
  } catch (e) {
    res.status(500).json({ error: "Lỗi GPT" });
  }
}
