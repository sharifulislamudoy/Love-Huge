import { GoogleGenAI } from "@google/genai";

// Helper to strip the prefix from base64 string if present (Gemini often prefers raw base64 or specific formats)
// The SDK usually handles standard base64 strings, but we ensure we pass the data correctly.
const extractBase64Data = (dataUrl: string): string => {
  return dataUrl.split(',')[1];
};

export const generateLoveImage = async (
  person1Base64: string,
  person2Base64: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Nano Banana model maps to gemini-2.5-flash-image
  const model = "gemini-2.5-flash-image";

  const prompt = `
    Generate a hyper-realistic, high-quality photograph of the two people provided in the input images hugging each other affectionately and romantically.
    
    The first image provided is Person A.
    The second image provided is Person B.
    
    Create a new composition where Person A and Person B are embracing in a warm, loving hug.
    Ensure their facial features, hairstyles, and skin tones closely match the source images to maintain identity consistency.
    The lighting should be soft, cinematic, and romantic (golden hour or soft studio lighting).
    The background should be a blurred, scenic outdoor setting or a cozy indoor atmosphere, adding to the romantic mood.
    The image must be photorealistic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, or we could detect
              data: extractBase64Data(person1Base64)
            }
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: extractBase64Data(person2Base64)
            }
          }
        ]
      },
      config: {
        // imageConfig can be used if we want specific aspect ratios, but defaults are usually fine.
        // For Nano Banana, we don't use responseMimeType: 'application/json'
      }
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error("No content generated.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in the response.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image. Please try again.");
  }
};