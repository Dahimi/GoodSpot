import React from 'react';
import { UserStats } from '../types';

interface StatsBarProps {
  stats: UserStats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6 max-w-md mx-auto">
      <div className="flex justify-around">
        <div className="text-center">
          <p className="text-sm text-gray-500">Current Streak</p>
          <p className="text-2xl font-bold text-green-600">{stats.streak} days</p>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-500">Total Good Deeds</p>
          <p className="text-2xl font-bold text-green-600">{stats.totalCompleted}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsBar; 