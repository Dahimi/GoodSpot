'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button from '../components/Button';
import Footer from '../components/Footer';

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mx-auto mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-green-600"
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

        <h1 className="text-3xl font-bold text-gray-800 mb-2">GoodSpot</h1>
        
        <p className="text-gray-600 mb-2">
          One good deed a day, right where you are.
        </p>
        
        <p className="text-sm text-gray-500 mb-8">
          Get a personalized suggestion for a small act of kindness based on your location.
        </p>

        <div className="space-y-6">
          <div className="flex items-center space-x-4 text-left">
            <div className="flex-shrink-0 bg-green-100 rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-green-600"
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
            <div>
              <h3 className="font-medium text-gray-800">Location-Based</h3>
              <p className="text-sm text-gray-500">Suggestions tailored to where you are</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-left">
            <div className="flex-shrink-0 bg-green-100 rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Quick & Simple</h3>
              <p className="text-sm text-gray-500">Takes just a moment to make a difference</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-left">
            <div className="flex-shrink-0 bg-green-100 rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Track Your Impact</h3>
              <p className="text-sm text-gray-500">See how your good deeds add up</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button
            onClick={() => router.push('/app')}
            fullWidth
          >
            Get Started
          </Button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
