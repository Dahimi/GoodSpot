import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

// Define the GoodDeedSuggestion interface
export interface GoodDeedSuggestion {
  id: string;
  text: string;
  locationType: 'urban' | 'suburban' | 'any';
  timeOfDay: ('morning' | 'afternoon' | 'evening')[];
  impact: string;
  source?: string;
}

// Initialize the Gemini API client
const getGeminiClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_GEMINI_API_KEY is not defined');
  }
  
  return new GoogleGenerativeAI(apiKey);
};

// Generate good deed suggestions based on location and time of day
export async function generateGoodDeedSuggestion(
  locationType: 'urban' | 'suburban' | 'any',
  timeOfDay: 'morning' | 'afternoon' | 'evening',
  previousDeeds: string[] = [],
  locationInfo?: {
    city?: string;
    country?: string;
    address?: string;
  }
): Promise<GoodDeedSuggestion> {
  try {
    const genAI = getGeminiClient();
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      safetySettings: [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
      ],
    });

    // Create the prompt
    const previousDeedsText = previousDeeds.length > 0 
      ? `Previously suggested deeds (avoid suggesting these again): ${previousDeeds.join(', ')}.` 
      : '';
    
    const locationContext = locationInfo?.city
      ? `in ${locationInfo.city}, ${locationInfo.country || ''}`
      : locationType === 'urban'
        ? 'in an urban area with many people, businesses, and public transportation'
        : locationType === 'suburban'
        ? 'in a suburban area with residential neighborhoods, some local businesses, and more space'
        : 'in any location';
    
    const timeContext = 
      timeOfDay === 'morning' ? 'in the morning hours (6am-12pm)'
      : timeOfDay === 'afternoon' ? 'in the afternoon hours (12pm-6pm)'
      : 'in the evening hours (6pm-10pm)';
    
    const prompt = `
      Suggest one specific, actionable good deed that someone could do today ${locationContext} and ${timeContext}.
      
      The good deed should:
      1. Be specific and actionable (not vague like "be kind")
      2. Be doable within 30 minutes
      3. Have a positive impact on others or the community
      4. Be appropriate for the location type and time of day
      5. Not require special skills or significant money
      
      ${previousDeedsText}
      
      Return your response in JSON format with these fields:
      - text: The good deed suggestion text
      - locationType: The location type this deed is suitable for ("urban", "suburban", or "any")
      - timeOfDay: An array of times of day this deed is suitable for (can include "morning", "afternoon", "evening")
      - impact: A brief description of the positive impact this deed can have
      - source: (optional) Any source or reference for the suggestion
      
      Example:
      {
        "text": "Buy coffee for the person behind you in line",
        "locationType": "urban",
        "timeOfDay": ["morning", "afternoon"],
        "impact": "Creates a chain of kindness and brightens someone's day",
        "source": "Random Acts of Kindness Foundation"
      }
    `;

    // Make the API call - Note: Web search is enabled at the model level
    // For simplicity, we're using a standard call here
    const result = await model.generateContent(prompt);

    const responseText = result.response.text();
    
    // Extract JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not extract JSON from response');
    }
    
    const jsonStr = jsonMatch[0];
    const response = JSON.parse(jsonStr);
    
    // Generate a unique ID for the suggestion
    const id = Math.random().toString(36).substring(2, 11);
    
    return {
      id,
      ...response,
    };
  } catch (error) {
    console.error('Error generating good deed suggestion:', error);
    
    // Return a fallback suggestion if the API call fails
    return {
      id: Math.random().toString(36).substring(2, 11),
      text: "Help someone carry their groceries or heavy items",
      locationType: "any",
      timeOfDay: ["morning", "afternoon", "evening"],
      impact: "Assist someone who might be struggling with a physical task",
    };
  }
} 