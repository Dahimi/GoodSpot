'use client';

import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import LocationRequest from '../../components/LocationRequest';
import DeedCard from '../../components/DeedCard';
import StatsBar from '../../components/StatsBar';
import LoadingSpinner from '../../components/LoadingSpinner';
import CommunityImpact from '../../components/CommunityImpact';
import Footer from '../../components/Footer';

export default function AppPage() {
  const {
    currentDeed,
    userStats,
    isLoading,
    error,
    markDeedComplete,
    refreshDeed,
    locationGranted,
    requestLocation,
  } = useApp();

  useEffect(() => {
    // Check if we already have location permission
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (result.state === 'granted') {
          requestLocation();
        }
      });
    }
  }, [requestLocation]);

  const handleCompleteDeed = async (id: string) => {
    try {
      await markDeedComplete(id);
      await refreshDeed();
    } catch (error) {
      console.error('Error handling deed completion:', error);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-4 py-8">
      <header className="max-w-md mx-auto mb-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">GoodSpot</h1>
        <p className="text-gray-600 text-center">One good deed at a time</p>
      </header>

      {userStats.totalCompleted > 0 && <StatsBar stats={userStats} />}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="large" />
        </div>
      ) : !locationGranted ? (
        <LocationRequest
          onRequest={requestLocation}
          isLoading={isLoading}
          error={error}
        />
      ) : currentDeed ? (
        <DeedCard
          deed={currentDeed}
          onComplete={handleCompleteDeed}
          onSkip={refreshDeed}
          isLoading={isLoading}
        />
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto text-center">
          <p className="text-gray-700">
            {error || "Something went wrong. Please try again."}
          </p>
        </div>
      )}

      {/* Community impact section */}
      <div className="mt-8">
        <CommunityImpact />
      </div>
      
      <Footer />
    </main>
  );
} 