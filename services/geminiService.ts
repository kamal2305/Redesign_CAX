
import { GoogleGenAI } from "@google/genai";

// Get API key from environment variables
const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('Warning: GEMINI_API_KEY or API_KEY not set. AI assistant will not work.');
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function getArchitecturalAdvice(userQuery: string): Promise<string> {
  if (!ai) {
    return "AI assistant is not configured. Please contact our main office for expert consultation.";
  }

  try {
    // Using gemini-2.0-flash for fast and capable responses
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [{ role: 'user', parts: [{ text: userQuery }] }],
      config: {
        systemInstruction: "You are an elite architectural consultant for CreateX Architects based in Chennai, India. Be professional, inspiring, and concise. Offer advice on design trends, sustainable materials, and construction feasibility. If asked about CreateX, speak highly of our commitment to excellence and innovation.",
        temperature: 0.7,
      },
    });
    
    // Extract text from response
    const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || "I apologize, I'm having trouble processing that right now. How else can I assist you with your design journey?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently unavailable to provide deep architectural insights. Please contact our main office for expert consultation.";
  }
}
