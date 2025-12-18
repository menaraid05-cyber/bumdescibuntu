
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API with the required named parameter and environment variable directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getKnowledgeInsight(prompt: string, unit: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: Anda adalah asisten ahli manajemen BUMDes Desa Cibuntu khusus unit ${unit}.
      Instruksi: Jawablah pertanyaan berikut dengan data teknis dan saran praktis.
      Pertanyaan: ${prompt}`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, sistem sedang sibuk. Silakan coba lagi nanti.";
  }
}

export async function analyzeFinancials(records: any[]) {
  try {
    const prompt = `Analisa data keuangan berikut dan berikan 3 poin rekomendasi strategis: ${JSON.stringify(records)}`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Gagal menganalisa data.";
  }
}
