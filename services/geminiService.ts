
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is present.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        recipeName: { type: Type.STRING, description: "Nama resep masakan." },
        description: { 
            type: Type.STRING, 
            description: "Deskripsi singkat resep (2-3 kalimat). Wajib diawali dengan teks persis seperti ini: 'Terima kasih! Aku lihat ada banyak {jenis bahan} di kulkas kamu. Kamu bisa coba: buat ' dan dilanjutkan dengan deskripsi resepnya." 
        },
        requiredIngredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Semua bahan yang dibutuhkan untuk resep ini."
        },
        missingIngredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Bahan-bahan yang tidak ada di gambar dan perlu dibeli."
        }
    },
    required: ["recipeName", "description", "requiredIngredients", "missingIngredients"]
};

export const getRecipeFromImage = async (base64Image: string): Promise<Recipe> => {
    const prompt = `
        Anda adalah asisten koki ahli yang ramah. Analisis bahan-bahan dalam gambar yang diberikan.
        Berdasarkan bahan-bahan tersebut, sarankan satu resep yang sederhana dan cepat.
        Ikuti skema JSON yang diberikan untuk menyusun respons Anda.
        Respons Anda HARUS dalam format JSON. Jangan sertakan teks apa pun di luar objek JSON.
    `;
    
    const imagePart = {
        inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
        }
    };

    const textPart = { text: prompt };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: recipeSchema,
                temperature: 0.5,
            }
        });

        const jsonText = response.text.trim();
        const recipeData = JSON.parse(jsonText);
        
        // Basic validation
        if (!recipeData.recipeName || !recipeData.requiredIngredients) {
            throw new Error("Invalid recipe data structure received from API.");
        }

        return recipeData as Recipe;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Maaf, terjadi kesalahan saat memproses gambar Anda. Silakan coba lagi.");
    }
};
