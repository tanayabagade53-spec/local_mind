import { GoogleGenAI, Type } from "@google/genai";
import { LocalDNA, PlaceRecommendation, UserLocation } from "../types";
import { MOCK_RECOMMENDATIONS } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === 'undefined' || apiKey === '') return null;
  return new GoogleGenAI({ apiKey });
};

export const generateRecommendations = async (
  city: string,
  dna: LocalDNA,
  userLocation?: UserLocation
): Promise<PlaceRecommendation[]> => {
  const ai = getClient();
  
  if (!ai) {
    console.warn("No valid API Key found for Gemini. Using mock data.");
    await new Promise(resolve => setTimeout(resolve, 1000));
    return MOCK_RECOMMENDATIONS;
  }

  const prompt = `
    Find 5 unique, authentic, and "hidden gem" places in ${city} for a user with this profile:
    - Lifestyle: ${dna.lifestyle}
    - Budget Level: ${dna.budget}
    - Crowd Tolerance: ${dna.crowdPreference}
    - Peak Activity Time: ${dna.timePreference}
    - Food Preferences: ${dna.foodPreference.join(", ")}
    
    ${userLocation ? `The user is currently near ${userLocation.lat}, ${userLocation.lng}. Prioritize interesting spots nearby.` : ''}

    Focus on places that offer a true local experience, avoiding major tourist traps.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are LocalMind, an expert local guide. You provide highly personalized, authentic recommendations for Indian cities. Always respond in valid JSON format following the requested schema. Ensure place names are specific and searchable on Google Maps.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              localAuthenticityScore: { type: Type.NUMBER },
              bestTime: { type: Type.STRING },
              aiReasoning: { type: Type.STRING },
              crowdBadge: { type: Type.STRING, enum: ["Hidden Gem", "Local Favorite", "Buzzing"] },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "category", "description", "localAuthenticityScore", "aiReasoning", "crowdBadge", "tags"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");

    let cleanText = text.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.replace(/^```json/, "").replace(/```$/, "");
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```/, "").replace(/```$/, "");
    }

    const data = JSON.parse(cleanText);
    return data.map((item: any, index: number) => ({
      ...item,
      id: item.id || `gen-${Date.now()}-${index}`,
      touristScore: 100 - (item.localAuthenticityScore || 50),
      coordinates: { lat: 0, lng: 0 } // Will be hydrated by Maps if available
    }));

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    return MOCK_RECOMMENDATIONS;
  }
};
