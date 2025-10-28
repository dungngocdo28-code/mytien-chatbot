export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const { text } = req.body;

  try {
    const fpt = await fetch("https://api.fpt.ai/hmi/tts/v5", {
      method: "POST",
      headers: {
        "api-key": process.env.FPT_API_KEY,
        "voice": "banmai",
        "speed": "0"
      },
      body: text
    });

    const data = await fpt.json();
    res.status(200).json({ url: data.async });
  } catch (error) {
    console.error("TTS Error:", error);
    res.status(500).json({ error: "TTS Error" });
  }
}
