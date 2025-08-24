import { NextRequest, NextResponse } from 'next/server';
import goodDeeds from '../../../data/goodDeeds.json';
import { GoodDeed } from '../../../types';

// Base community stats
const baseStats = {
  totalDeedsCompleted: 12487,
  activeUsers: 532,
  topDeed: "Pick up 5 pieces of litter on your walk",
  impactAreas: ["Environment", "Community Support", "Mental Health", "Local Economy"]
};

// Keep track of stats between requests (in-memory storage)
let communityStats = { ...baseStats };
let lastReset = Date.now();

// Reset stats every 24 hours to simulate new users/activity
const RESET_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request: NextRequest) {
  // Check if we need to reset stats (once per day)
  const now = Date.now();
  if (now - lastReset > RESET_INTERVAL) {
    communityStats = { ...baseStats };
    lastReset = now;
  }
  
  // Check if this is a stats update request
  const searchParams = request.nextUrl.searchParams;
  const updateParam = searchParams.get('update');
  const deedId = searchParams.get('deedId');
  
  if (updateParam === 'true') {
    // Increment completed deeds count
    communityStats.totalDeedsCompleted += 1;
    
    // Increment active users (simulated)
    if (Math.random() > 0.7) {
      communityStats.activeUsers += 1;
    }
    
    // Update top deed if a deed ID was provided
    if (deedId) {
      const deed = (goodDeeds as GoodDeed[]).find(d => d.id === deedId);
      if (deed) {
        communityStats.topDeed = deed.text;
      }
    }
  }
  
  return NextResponse.json(communityStats);
} 