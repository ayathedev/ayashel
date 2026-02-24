import { GoogleGenAI } from "@google/genai";

const PROMPT = `A high-quality, realistic anime-style character mascot named Akorn. 
Akorn is a hybrid of a cat and a squirrel. 
Features:
- Cute cat ears with soft fur tufts.
- A large, extremely fluffy and bushy squirrel tail.
- Long, thin, textured dreadlocks like Jonathan Davis from Korn, with small emerald green beads.
- Wearing a clean, stylish white zip-up tracksuit hoodie with emerald green accents, in the style of the singer Akon.
- The character has a cool, slightly edgy nu-metal vibe but remains adorable.
- Realistic anime art style with cinematic lighting and high detail.
- White background.`;

export async function generateMascotImage(): Promise<string | null> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: [{ parts: [{ text: PROMPT }] }],
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating mascot:", error);
    return null;
  }
}
