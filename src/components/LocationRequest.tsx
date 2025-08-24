import React from 'react';
import Button from './Button';

interface LocationRequestProps {
  onRequest: () => void;
  isLoading: boolean;
  error: string | null;
}

const LocationRequest: React.FC<LocationRequestProps> = ({
  onRequest,
  isLoading,
  error,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto text-center">
      <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Share Your Location
      </h2>

      <p className="text-gray-600 mb-6">
        To suggest a good deed based on your location, we need permission to access your location.
                  We don&apos;t store your precise location data.
      </p>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <Button
        onClick={onRequest}
        disabled={isLoading}
        fullWidth
      >
        {isLoading ? 'Getting Location...' : 'Allow Location Access'}
      </Button>
    </div>
  );
};

export default LocationRequest; 