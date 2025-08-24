import React from 'react';
import { GoodDeed } from '../types';
import Button from './Button';

interface DeedCardProps {
  deed: GoodDeed;
  onComplete: (id: string) => Promise<void>;
  onSkip: () => void;
  isLoading?: boolean;
}

const DeedCard: React.FC<DeedCardProps> = ({
  deed,
  onComplete,
  onSkip,
  isLoading = false,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
        Today&apos;s Good Deed
      </h2>

      <p className="text-xl text-center text-gray-700 mb-4">
        {deed.text}
      </p>

      <div className="bg-green-50 rounded-lg p-3 mb-6">
        <p className="text-sm text-center text-green-800">
          <span className="font-semibold">Impact:</span> {deed.impact}
        </p>
      </div>

      <div className="space-y-3">
        <Button
          variant="success"
          fullWidth
          onClick={async () => {
            try {
              await onComplete(deed.id);
            } catch (error) {
              console.error('Error completing deed:', error);
            }
          }}
          disabled={isLoading}
        >
          I Did It! 🎉
        </Button>
        
        <Button
          variant="secondary"
          fullWidth
          onClick={onSkip}
          disabled={isLoading}
        >
          Get Another Suggestion
        </Button>
      </div>
    </div>
  );
};

export default DeedCard; 