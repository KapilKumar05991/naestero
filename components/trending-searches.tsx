import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function TrendingSearches() {

  const city = 'Mumbai';
  
  const baseTrendingSearches = [
    'Best Restaurants',
    'Hotels near Airport',
    'Emergency Hospitals',
    'Beauty Salons',
    'Gyms with Swimming Pool',
    'Top IT Companies',
    'Mobile Repair Services',
    'PG for Students',
    'Real Estate Agents',
    'Fashion Boutiques',
    'Dental Clinics',
    'AC Repair Services'
  ];

  // Dynamically add city to trending searches for SEO
  const trendingSearches = baseTrendingSearches.map(search => `${search} in ${city}`);

  return (
    <div className='p-4 md:px-12'>
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600"/>
          <h2 className="text-gray-900 text-lg sm:text-xl">Trending Searches in {city}</h2>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {trendingSearches.map((search, index) => (
            <button
              key={index}
              className="px-3 sm:px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors"
              title={`Search for ${search}`}
              aria-label={`Search for ${search}`}
            >
              {search}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}