'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button from '../../components/Button';
import Footer from '../../components/Footer';

export default function Privacy() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Overview</h2>
            <p>
              GoodSpot is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our web application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Information We Collect</h2>
            <p className="mb-2">
              We collect the following types of information:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your approximate location (when you grant permission)</li>
              <li>Information about completed good deeds</li>
              <li>Usage statistics to improve the app</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">How We Use Your Information</h2>
            <p className="mb-2">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide location-based good deed suggestions</li>
              <li>Track your progress and impact</li>
              <li>Improve the app experience</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Data Storage</h2>
            <p>
              Your completed deeds and progress are stored locally on your device using browser local storage. We do not store your precise location data on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at privacy@goodspot.example.com.
            </p>
          </section>
        </div>

        <div className="mt-8">
          <Button
            onClick={() => router.back()}
            variant="secondary"
          >
            Go Back
          </Button>
        </div>
      </div>
      
      <Footer />
    </main>
  );
} 