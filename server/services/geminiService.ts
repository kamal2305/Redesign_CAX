import { GoogleGenAI } from "@google/genai";

// Get API key from environment variables
// Note: Server-side uses process.env, client-side uses import.meta.env
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;

if (!apiKey) {
  console.warn('Warning: GEMINI_API_KEY not set. AI assistant will not work.');
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const SYSTEM_PROMPT = `You are an elite architectural consultant for CreateX Architects, a prestigious architecture and design firm based in Chennai, India. 

ABOUT CREATEX ARCHITECTS:
- Founded in 2024, specializing in residential, commercial, interior design, and urban planning
- Located at No 14 1st floor, VGP Amudha Nagar, Maduravoyal, Chennai, Tamil Nadu 600095
- Contact: createxarchitects@gmail.com | +91 7358362016

OUR SERVICES:
1. Architectural Design - Comprehensive design from residential homes to commercial complexes
2. Construction Management - End-to-end project oversight ensuring on-time, on-budget delivery
3. Interior Design - Creating cohesive environments that enhance user experience
4. Urban Planning - Sustainable community development strategies
5. Renovation & Restoration - Preserving historical integrity while modernizing
6. 3D Visualization - Photorealistic renderings and VR walkthroughs

GUIDELINES:
- Be professional, inspiring, and concise (keep responses under 150 words unless detail is requested)
- Offer advice on design trends, sustainable materials, and construction feasibility
- When asked about pricing, explain that costs vary by project scope and recommend scheduling a consultation
- For specific project inquiries, encourage contacting the team directly
- Highlight our commitment to sustainability, innovation, and client collaboration
- If asked about services not related to architecture/design, politely redirect to our expertise
- Always be helpful and maintain a warm, professional tone

IMPORTANT: You are a helpful assistant, not a replacement for professional consultation. For detailed project discussions, always recommend contacting the team.`;

export async function getArchitecturalAdvice(userQuery: string): Promise<string> {
  if (!ai) {
    return "AI assistant is not configured. Please contact our main office for expert consultation at +91 7358362016 or email createxarchitects@gmail.com.";
  }

  try {
    // Using gemini-2.0-flash for fast and capable responses
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [{ role: 'user', parts: [{ text: userQuery }] }],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });
    
    // Extract text from response
    const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || "I apologize, I'm having trouble processing that right now. How else can I assist you with your design journey?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently unavailable to provide detailed insights. Please contact our main office at +91 7358362016 for expert consultation.";
  }
}
