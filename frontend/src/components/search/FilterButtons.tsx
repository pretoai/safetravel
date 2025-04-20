import React, { useState } from 'react';

const FilterButtons: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>(['all']);
  
  const toggleFilter = (filter: string) => {
    if (filter === 'all') {
      setActiveFilters(['all']);
    } else {
      const newFilters = activeFilters.includes(filter)
        ? activeFilters.filter(f => f !== filter)
        : [...activeFilters.filter(f => f !== 'all'), filter];
      
      setActiveFilters(newFilters.length === 0 ? ['all'] : newFilters);
    }
  };
  
  const isActive = (filter: string) => activeFilters.includes(filter);
  
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
      <h3 className="font-heading font-semibold text-lg mb-3">Filter Results</h3>
      <div className="flex flex-wrap gap-3">
        <button 
          className={`filter-btn px-4 py-2 rounded-full text-sm transition-colors ${
            isActive('all') 
              ? 'bg-[#8a2be2] text-white' 
              : 'bg-white border border-gray-300'
          }`}
          onClick={() => toggleFilter('all')}
        >
          All Areas
        </button>
        <button 
          className={`filter-btn px-4 py-2 rounded-full text-sm transition-colors ${
            isActive('safe-neighborhoods') 
              ? 'bg-[#8a2be2] text-white' 
              : 'bg-white border border-gray-300'
          }`}
          onClick={() => toggleFilter('safe-neighborhoods')}
        >
          Safe Neighborhoods
        </button>
        <button 
          className={`filter-btn px-4 py-2 rounded-full text-sm transition-colors ${
            isActive('accommodations') 
              ? 'bg-[#8a2be2] text-white' 
              : 'bg-white border border-gray-300'
          }`}
          onClick={() => toggleFilter('accommodations')}
        >
          Female-Friendly Accommodations
        </button>
        <button 
          className={`filter-btn px-4 py-2 rounded-full text-sm transition-colors ${
            isActive('transport') 
              ? 'bg-[#8a2be2] text-white' 
              : 'bg-white border border-gray-300'
          }`}
          onClick={() => toggleFilter('transport')}
        >
          Public Transport
        </button>
        <button 
          className={`filter-btn px-4 py-2 rounded-full text-sm transition-colors ${
            isActive('medical') 
              ? 'bg-[#8a2be2] text-white' 
              : 'bg-white border border-gray-300'
          }`}
          onClick={() => toggleFilter('medical')}
        >
          Medical Facilities
        </button>
      </div>
    </div>
  );
};

export default FilterButtons;
