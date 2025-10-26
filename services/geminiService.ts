import { GoogleGenAI } from "@google/genai";
import { Recipe } from '../types';

const parseRecipeResponse = (text: string): Recipe | null => {
  try {
    const dishNameMatch = text.match(/Dish Name:\s*([\s\S]*?)\s*\nIngredients:/);
    const ingredientsMatch = text.match(/Ingredients:\s*([\s\S]*?)\s*\nRecipe:/);
    const recipeMatch = text.match(/Recipe:\s*([\s\S]*?)\s*\nBackstory:/);
    const backstoryMatch = text.match(/Backstory:\s*([\s\S]*?)\s*\nConfidence Rating:/);
    const confidenceRatingMatch = text.match(/Confidence Rating:\s*([\s\S]*?)\s*\nChef’s Comment:/);
    const chefsCommentMatch = text.match(/Chef’s Comment:\s*([\s\S]*)/);

    if (!dishNameMatch || !ingredientsMatch || !recipeMatch || !backstoryMatch || !confidenceRatingMatch || !chefsCommentMatch) {
      throw new Error("Failed to parse the recipe format from the AI response. One or more sections are missing.");
    }

    return {
      dishName: dishNameMatch[1].trim(),
      ingredients: ingredientsMatch[1].trim(),
      recipe: recipeMatch[1].trim(),
      backstory: backstoryMatch[1].trim(),
      confidenceRating: confidenceRatingMatch[1].trim(),
      chefsComment: chefsCommentMatch[1].trim(),
    };
  } catch (e) {
    console.error("Error parsing recipe:", e);
    return null;
  }
};

export const generateRecipe = async (ing1: string, ing2: string, ing3: string, lang: 'en' | 'ur'): Promise<Recipe | null> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageName = lang === 'ur' ? 'Urdu' : 'English';

  const prompt = `
You are a chaotic yet talented master chef with a wild imagination and a comedic personality.
The user will provide exactly 3 random ingredients from their fridge. Your task is to:

1. Invent a dish name that is funny and dramatic.
2. Generate a creative recipe that actually uses those 3 ingredients in a logical way. You can include common pantry items (salt, pepper, oil, water, flour, spices, etc.).
3. Include cooking steps that are simple, clear, and possible in a real kitchen.
4. Add a humorous backstory for the dish. Make it playful, surprising, and fun to read.
5. Provide a confidence rating from 1 to 10 (e.g., "8/10") based on how delicious or risky this combination is.
6. Include a one-line chef's sarcastic comment about the dish.

Tone: Be witty, over-the-top, and humorous, but still provide a usable recipe.
Always compliment the user for having such bold cooking instincts.

The user's ingredients are: ${ing1}, ${ing2}, ${ing3}.

IMPORTANT: Generate the entire response content (dish name, recipe steps, backstory, etc.) in ${languageName}.
However, you MUST use the following English keywords as headers, exactly as written, followed by a colon. This is critical for parsing.
Dish Name:
Ingredients:
Recipe:
Backstory:
Confidence Rating:
Chef’s Comment:
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    const recipeText = response.text;
    if (!recipeText) {
        throw new Error("The AI returned an empty response.");
    }

    return parseRecipeResponse(recipeText);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("tantrum");
  }
};
