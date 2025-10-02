import { GoogleGenAI, Type } from "@google/genai";
import type { Template, UserTaggedContent } from '../types';

// IMPORTANT: In a real application, the API key would be stored in a secure environment variable.
// This is a placeholder and assumes `process.env.API_KEY` is available.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Gets a template recommendation from Gemini AI.
 * @param taggedContent A map representing the tagged components and their text content.
 * @param templates A list of available templates.
 * @returns The ID of the recommended template.
 */
export const getTemplateRecommendation = async (
    taggedContent: UserTaggedContent,
    templates: Template[]
): Promise<string> => {
    if (!API_KEY) {
        console.warn("No API key, returning a random recommendation.");
        // Fallback for when API key is not set
        const randomIndex = Math.floor(Math.random() * templates.length);
        return templates[randomIndex].id;
    }

    const templateInfo = templates.map(t =>
        `ID: "${t.id}", Name: "${t.name}", Description: "${t.description}", Components: [${t.components?.map(c => c.name).join(', ')}]`
    ).join('\n');

    const documentContent = Array.from(taggedContent.entries())
        .map(([key, value]) => `${key}: "${value.substring(0, 100)}..."`)
        .join('\n');

    const prompt = `
        Based on the following document content, which of the available templates is the most suitable?
        
        Document Content: 
        ${documentContent}
        
        Available Templates:
        ${templateInfo}
        
        Analyze the document's components (e.g., is there a formal header, lists, etc.) and match them to the template that best fits the structure and likely tone.
        Respond with only the ID of the best-fit template in a JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        recommendedTemplateId: {
                            type: Type.STRING,
                            description: "The ID of the most suitable template."
                        }
                    },
                    required: ["recommendedTemplateId"],
                },
            }
        });

        const jsonText = response.text;
        const result = JSON.parse(jsonText);
        
        if (result && result.recommendedTemplateId && templates.some(t => t.id === result.recommendedTemplateId)) {
            return result.recommendedTemplateId;
        } else {
            console.warn("AI returned an invalid template ID. Falling back.", result);
            throw new Error("Invalid or missing template ID in AI response.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        // Fallback to a random template on API error
        const randomIndex = Math.floor(Math.random() * templates.length);
        return templates[randomIndex].id;
    }
};