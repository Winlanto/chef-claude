const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { ingredients } = req.body ?? {};
  if (
    !Array.isArray(ingredients) ||
    ingredients.length === 0 ||
    !ingredients.every((ingredient) => typeof ingredient === "string")
  ) {
    return res.status(400).json({ error: "Invalid ingredients" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Recipe service is not configured" });
  }

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `I have ${ingredients.join(", ")}. Please give me a recipe you'd recommend I make!`,
                },
              ],
            },
          ],
          generationConfig: { maxOutputTokens: 1024 },
        }),
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", response.status, errorText);
      return res.status(502).json({ error: "Recipe service request failed" });
    }

    const data = await response.json();
    const recipe = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof recipe !== "string" || !recipe) {
      return res
        .status(502)
        .json({ error: "Recipe service returned no recipe" });
    }

    return res.status(200).json({ recipe });
  } catch (err) {
    console.error("Gemini fetch exception:", err);
    return res.status(502).json({ error: "Recipe service request failed" });
  }
}
