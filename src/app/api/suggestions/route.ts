import { NextRequest, NextResponse } from 'next/server';
import { generateGoodDeedSuggestion } from '../../../utils/geminiUtils';
import { LocationType, TimeOfDay } from '../../../types';

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const locationType = (searchParams.get('locationType') || 'any') as LocationType;
    const timeOfDay = (searchParams.get('timeOfDay') || 'morning') as TimeOfDay;
    const previousDeedsParam = searchParams.get('previousDeeds') || '';
    
    // Parse previous deeds if provided
    const previousDeeds = previousDeedsParam ? previousDeedsParam.split(',') : [];
    
    // Get location information if provided
    const city = searchParams.get('city') || undefined;
    const country = searchParams.get('country') || undefined;
    const address = searchParams.get('address') || undefined;
    
    const locationInfo = city || country || address 
      ? { city, country, address }
      : undefined;
    
    // Generate a suggestion
    const suggestion = await generateGoodDeedSuggestion(
      locationType,
      timeOfDay,
      previousDeeds,
      locationInfo
    );
    
    return NextResponse.json(suggestion);
  } catch (error) {
    console.error('Error in suggestion API:', error);
    return NextResponse.json(
      { error: 'Failed to generate suggestion' },
      { status: 500 }
    );
  }
} 