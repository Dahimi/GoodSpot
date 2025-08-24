'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GoodDeed, UserLocation, UserStats, LocationType } from '../types';
import { getUserLocation, determineLocationType, getTimeOfDay } from '../utils/locationUtils';
import { getRandomDeed, getCompletedDeeds, saveCompletedDeed, calculateStreak, getGeminiDeedSuggestion } from '../utils/deedUtils';

interface AppContextType {
  currentDeed: GoodDeed | null;
  userLocation: UserLocation | null;
  userStats: UserStats;
  isLoading: boolean;
  error: string | null;
  markDeedComplete: (deedId: string) => Promise<void>;
  refreshDeed: () => Promise<void>;
  locationGranted: boolean;
  requestLocation: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentDeed, setCurrentDeed] = useState<GoodDeed | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [userStats, setUserStats] = useState<UserStats>({
    completedDeeds: [],
    streak: 0,
    totalCompleted: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [locationGranted, setLocationGranted] = useState<boolean>(false);

  // Load user stats from local storage
  useEffect(() => {
    // Only run in browser environment
    if (typeof window !== 'undefined') {
      const completedDeeds = getCompletedDeeds();
      const streak = calculateStreak(completedDeeds);
      
      setUserStats({
        completedDeeds,
        streak,
        totalCompleted: completedDeeds.length,
      });
      
      setIsLoading(false);
    }
  }, []);

  // Request user location
  const requestLocation = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log('Requesting location...');
      const location = await getUserLocation();
      console.log('Got location:', location);
      
      // Default to 'any' if location determination fails
      let locationType: LocationType = 'any';
      try {
        locationType = await determineLocationType(location.latitude, location.longitude);
        console.log('Determined location type:', locationType);
      } catch (locError) {
        console.warn('Could not determine location type, using default:', locError);
      }
      
      setUserLocation({
        ...location,
        locationType,
      });
      
      setLocationGranted(true);
      
      // Get a deed based on location and time
      await refreshDeed();
    } catch (error) {
      setError('Could not access your location. Please check your browser settings.');
      setIsLoading(false);
      console.error('Location error:', error);
    }
  };

  // Get a new deed suggestion
  const refreshDeed = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // If location type is not available, use a fallback
      const locationType: LocationType = userLocation?.locationType || 'any';
      
      const timeOfDay = getTimeOfDay();
      const completedDeedIds = userStats.completedDeeds.map(deed => deed.deedId);
      
      console.log('Getting deed with:', { locationType, timeOfDay });
      
      // Try to get a suggestion from Gemini first, fall back to local suggestions
      let deed;
      try {
        deed = await getGeminiDeedSuggestion(
          locationType,
          timeOfDay,
          completedDeedIds,
          userLocation ? {
            city: userLocation.city,
            country: userLocation.country,
            address: userLocation.address
          } : undefined
        );
        console.log('Got Gemini suggestion:', deed);
      } catch (geminiError) {
        console.error('Error with Gemini suggestion, falling back to local:', geminiError);
        deed = getRandomDeed(
          locationType,
          timeOfDay,
          completedDeedIds
        );
      }
      
      setCurrentDeed(deed);
    } catch (error) {
      setError('Could not get a deed suggestion. Please try again.');
      console.error('Error getting deed suggestion:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mark a deed as complete
  const markDeedComplete = async (deedId: string): Promise<void> => {
    setIsLoading(true);
    
    try {
      await saveCompletedDeed(deedId);
      
      // Update user stats
      const completedDeeds = getCompletedDeeds();
      const streak = calculateStreak(completedDeeds);
      
      setUserStats({
        completedDeeds,
        streak,
        totalCompleted: completedDeeds.length,
      });
    } catch (error) {
      console.error('Error marking deed complete:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentDeed,
        userLocation,
        userStats,
        isLoading,
        error,
        markDeedComplete,
        refreshDeed,
        locationGranted,
        requestLocation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}; 