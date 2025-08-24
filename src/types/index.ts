export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type LocationType = 'urban' | 'suburban' | 'any';

export interface GoodDeed {
  id: string;
  text: string;
  locationType: LocationType;
  timeOfDay: TimeOfDay[];
  impact: string;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  locationType?: LocationType;
  address?: string;
  city?: string;
  country?: string;
}

export interface CompletedDeed {
  id: string;
  date: string;
  deedId: string;
}

export interface UserStats {
  completedDeeds: CompletedDeed[];
  streak: number;
  totalCompleted: number;
} 