import { LocationType, UserLocation } from '../types';

// Function to get user's location using browser geolocation API
export const getUserLocation = (): Promise<UserLocation> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    const options = {
      enableHighAccuracy: false, // Use less accurate but faster response
      timeout: 10000, // 10 seconds timeout
      maximumAge: 300000 // Accept positions up to 5 minutes old
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          // Get the location details
          const location: UserLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          
          // Try to get the address
          try {
            const addressInfo = await getAddressFromCoordinates(position.coords.latitude, position.coords.longitude);
            if (addressInfo) {
              location.address = addressInfo.address;
              location.city = addressInfo.city;
              location.country = addressInfo.country;
            }
          } catch (addressError) {
            console.warn('Could not get address:', addressError);
          }
          
          resolve(location);
        } catch (error) {
          console.error('Error processing location:', error);
          resolve({
            latitude: 37.7749, // Default to San Francisco coordinates
            longitude: -122.4194,
          });
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        // If there's an error, we'll provide a fallback location
        // This is just for demo purposes - in a real app you might handle this differently
        resolve({
          latitude: 37.7749, // Default to San Francisco coordinates
          longitude: -122.4194,
        });
      },
      options
    );
  });
};

// Get address from coordinates using reverse geocoding
export const getAddressFromCoordinates = async (
  latitude: number,
  longitude: number
): Promise<{ address: string; city: string; country: string } | null> => {
  try {
    // Use Nominatim OpenStreetMap API for reverse geocoding
    // This is free and doesn't require API keys, but has usage limits
    // For production, consider using Google Maps, Mapbox, or other services
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent': 'GoodSpot App (https://goodspot.example.com)'
        }
      }
    );
    
    if (!response.ok) {
      throw new Error(`Failed to get address: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Extract relevant address components
    const address = data.display_name || '';
    const city = data.address?.city || 
                data.address?.town || 
                data.address?.village || 
                data.address?.suburb ||
                '';
    const country = data.address?.country || '';
    
    return { address, city, country };
  } catch (error) {
    console.error('Error getting address from coordinates:', error);
    return null;
  }
};

// Determine location type based on coordinates
// This is a simplified version - in a real app, you would use a more sophisticated approach
export const determineLocationType = async (
  _latitude: number,
  _longitude: number
): Promise<LocationType> => {
  return new Promise((resolve) => {
    // For demo purposes, we'll use a simple heuristic
    // In a real app, you might use a reverse geocoding API to get more accurate data
    
    // Check if location is in a dense area (urban) or less dense area (suburban)
    // This is a placeholder logic - in real app you'd use population density data
    // or other relevant APIs to determine this more accurately
    
    // For now, we'll randomly assign urban or suburban with slight bias to urban
    const random = Math.random();
    if (random > 0.4) {
      resolve('urban');
    } else {
      resolve('suburban');
    }
  });
};

// Get current time of day
export const getTimeOfDay = (): 'morning' | 'afternoon' | 'evening' => {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 12) {
    return 'morning';
  } else if (hour >= 12 && hour < 18) {
    return 'afternoon';
  } else {
    return 'evening';
  }
}; 