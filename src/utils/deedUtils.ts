import { GoodDeed, LocationType, TimeOfDay, CompletedDeed } from '../types';
import goodDeeds from '../data/goodDeeds.json';
import { GoodDeedSuggestion } from './geminiUtils';

// Get a random good deed based on location type and time of day
export const getRandomDeed = (
  locationType: LocationType,
  timeOfDay: TimeOfDay,
  completedDeedIds: string[] = []
): GoodDeed => {
  // Filter deeds by location type and time of day
  const filteredDeeds = (goodDeeds as GoodDeed[]).filter((deed) => {
    // Match location type (any location type matches all)
    const locationMatches = deed.locationType === 'any' || deed.locationType === locationType;
    
    // Match time of day
    const timeMatches = deed.timeOfDay.includes(timeOfDay);
    
    // Exclude completed deeds
    const notCompleted = !completedDeedIds.includes(deed.id);
    
    return locationMatches && timeMatches && notCompleted;
  });

  // If no deeds match the criteria, fall back to any deed that hasn't been completed
  if (filteredDeeds.length === 0) {
    const anyDeeds = (goodDeeds as GoodDeed[]).filter(
      (deed) => !completedDeedIds.includes(deed.id)
    );
    
    // If all deeds have been completed, just return any deed
    if (anyDeeds.length === 0) {
      return (goodDeeds as GoodDeed[])[Math.floor(Math.random() * goodDeeds.length)];
    }
    
    return anyDeeds[Math.floor(Math.random() * anyDeeds.length)];
  }

  // Return a random deed from the filtered list
  return filteredDeeds[Math.floor(Math.random() * filteredDeeds.length)];
};

// Get a deed suggestion from the Gemini API
export const getGeminiDeedSuggestion = async (
  locationType: LocationType,
  timeOfDay: TimeOfDay,
  completedDeedIds: string[] = [],
  locationInfo?: {
    city?: string;
    country?: string;
    address?: string;
  }
): Promise<GoodDeed> => {
  try {
    // Get completed deed texts for context
    const completedDeeds = await getCompletedDeedTexts(completedDeedIds);
    
    // Build the API URL with location information
    let apiUrl = `/api/suggestions?locationType=${locationType}&timeOfDay=${timeOfDay}&previousDeeds=${completedDeeds.join(',')}`;
    
    // Add location info if available
    if (locationInfo?.city) {
      apiUrl += `&city=${encodeURIComponent(locationInfo.city)}`;
    }
    if (locationInfo?.country) {
      apiUrl += `&country=${encodeURIComponent(locationInfo.country)}`;
    }
    if (locationInfo?.address) {
      apiUrl += `&address=${encodeURIComponent(locationInfo.address)}`;
    }
    
    // Call our API endpoint
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error('Failed to get suggestion from API');
    }
    
    const suggestion: GoodDeedSuggestion = await response.json();
    
    // Convert to GoodDeed format
    return {
      id: suggestion.id,
      text: suggestion.text,
      locationType: suggestion.locationType,
      timeOfDay: suggestion.timeOfDay,
      impact: suggestion.impact,
    };
  } catch (error) {
    console.error('Error getting Gemini suggestion:', error);
    // Fall back to our local suggestions
    return getRandomDeed(locationType, timeOfDay, completedDeedIds);
  }
};

// Helper to get completed deed texts
const getCompletedDeedTexts = async (deedIds: string[]): Promise<string[]> => {
  if (deedIds.length === 0) return [];
  
  // Get the text of completed deeds
  const completedDeedTexts: string[] = [];
  
  // First try to get from local data
  const localDeeds = goodDeeds as GoodDeed[];
  
  for (const deedId of deedIds) {
    const deed = localDeeds.find(d => d.id === deedId);
    if (deed) {
      completedDeedTexts.push(deed.text);
    }
  }
  
  return completedDeedTexts;
};

// Save a completed deed to local storage
export const saveCompletedDeed = async (deedId: string): Promise<void> => {
  const now = new Date();
  const completedDeed: CompletedDeed = {
    id: Math.random().toString(36).substring(2, 9),
    date: now.toISOString(),
    deedId,
  };

  // Get existing completed deeds from local storage
  const existingData = localStorage.getItem('goodspot-completed');
  const completedDeeds: CompletedDeed[] = existingData ? JSON.parse(existingData) : [];
  
  // Add new deed to the list
  completedDeeds.push(completedDeed);
  
  // Save back to local storage
  localStorage.setItem('goodspot-completed', JSON.stringify(completedDeeds));
  
  // Update community stats by calling the API
  try {
    await fetch(`/api/stats?update=true&deedId=${deedId}`);
  } catch (error) {
    console.error('Error updating community stats:', error);
  }
};

// Get completed deeds from local storage
export const getCompletedDeeds = (): CompletedDeed[] => {
  const data = localStorage.getItem('goodspot-completed');
  return data ? JSON.parse(data) : [];
};

// Calculate user streak (consecutive days with completed deeds)
export const calculateStreak = (completedDeeds: CompletedDeed[]): number => {
  if (completedDeeds.length === 0) return 0;
  
  // Sort deeds by date (newest first)
  const sortedDeeds = [...completedDeeds].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  // Check if there's a deed from today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const latestDeedDate = new Date(sortedDeeds[0].date);
  latestDeedDate.setHours(0, 0, 0, 0);
  
  // If latest deed is not from today, streak is broken
  if (latestDeedDate.getTime() !== today.getTime()) {
    return 0;
  }
  
  // Count consecutive days
  let streak = 1;
  
  // Group deeds by day
  const deedsByDay = new Map<string, boolean>();
  sortedDeeds.forEach(deed => {
    const date = new Date(deed.date);
    date.setHours(0, 0, 0, 0);
    deedsByDay.set(date.toISOString(), true);
  });
  
  // Check previous days
  for (let i = 1; i <= 365; i++) {
    const prevDate = new Date(today);
    prevDate.setDate(today.getDate() - i);
    prevDate.setHours(0, 0, 0, 0);
    
    if (deedsByDay.has(prevDate.toISOString())) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}; 