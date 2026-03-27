// src/components/HeroSearch.jsx
import { useState } from 'react';

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState('buy');

  const tabs = [
    { id: 'buy', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
    { id: 'sell', label: 'Sell' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Tabs - responsive, centered, smaller on mobile */}
      <div className="flex justify-center mb-5 sm:mb-6">
        <div className="inline-flex bg-slate-900/70 backdrop-blur-lg border border-white/10 rounded-full overflow-hidden shadow-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 sm:px-8 md:px-10 text-sm sm:text-base md:text-lg font-medium transition-all duration-300 flex-1 ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-black shadow-inner'
                  : 'text-gray-300 hover:text-amber-300 hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Form - fully responsive grid */}
      <div className="bg-white/5 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-5 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* Location field - takes full width on mobile, spans 2 columns on desktop */}
            <div className="col-span-1 lg:col-span-2">
              <input
                type="text"
                placeholder={
                  activeTab === 'buy'
                    ? 'City, neighborhood, ZIP code...'
                    : activeTab === 'rent'
                    ? 'Where do you want to live?'
                    : 'Search sold homes or comps'
                }
                className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all duration-200 text-base"
              />
            </div>

            {/* Property Type */}
            <select className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all duration-200 text-base">
              <option value="">Any Property Type</option>
              <option>House</option>
              <option>Apartment / Condo</option>
              <option>Townhouse</option>
              <option>Villa / Estate</option>
              <option>Land / Lot</option>
            </select>

            {/* Price / Budget */}
            <input
              type="text"
              placeholder={
                activeTab === 'buy'
                  ? 'Max Price'
                  : activeTab === 'rent'
                  ? 'Max Monthly Rent'
                  : 'Price Range'
              }
              className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all duration-200 text-base"
            />

            {/* Search Button - full width on mobile, normal on larger screens */}
            <button className="w-full bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-black font-bold py-3.5 sm:py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-base sm:text-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search {activeTab === 'buy' ? 'Homes' : activeTab === 'rent' ? 'Rentals' : 'Sell'}
            </button>
          </div>

          
        </div>
      </div>
    </div>
  );
}