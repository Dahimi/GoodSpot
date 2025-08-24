import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

interface CommunityStats {
  totalDeedsCompleted: number;
  activeUsers: number;
  topDeed: string;
  impactAreas: string[];
}

const CommunityImpact: React.FC = () => {
  const [stats, setStats] = useState<CommunityStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { userStats } = useApp();

  // Fetch stats when component mounts or when userStats change
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching community stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [userStats.totalCompleted]); // Re-fetch when user completes a deed

  if (isLoading) {
    return <div className="text-center text-gray-500">Loading community stats...</div>;
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
        Community Impact
      </h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <p className="text-sm text-gray-500">Total Good Deeds</p>
          <p className="text-xl font-bold text-green-600">
            {stats.totalDeedsCompleted.toLocaleString()}
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-500">Active Users</p>
          <p className="text-xl font-bold text-green-600">
            {stats.activeUsers.toLocaleString()}
          </p>
        </div>
      </div>
      
      <div className="bg-green-50 rounded-lg p-3 mb-3">
        <p className="text-sm text-center text-green-800">
          <span className="font-semibold">Most Popular Deed:</span> {stats.topDeed}
        </p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-2">
        {stats.impactAreas.map((area) => (
          <span 
            key={area}
            className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
          >
            {area}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CommunityImpact; 