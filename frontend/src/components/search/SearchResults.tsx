import React, { useState } from 'react';
import { Destination } from '@/lib/types';
import Map from './Map';
import FilterButtons from './FilterButtons';
import SafetyScore from './SafetyScore';
import SafetySentiment from './SafetySentiment';
import Recommendations from './Recommendations';

interface SearchResultsProps {
  query: string;
  destinations: Destination[] | undefined;
  isLoading: boolean;
  error: unknown;
}

const SearchResults: React.FC<SearchResultsProps> = ({ query, destinations, isLoading, error }) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  
  // When destinations load, select the first one by default
  React.useEffect(() => {
    if (destinations && destinations.length > 0 && !selectedDestination) {
      setSelectedDestination(destinations[0]);
    }
  }, [destinations, selectedDestination]);
  
  return (
    <div className="flex flex-col lg:flex-row">
      {/* Map View (60% on desktop) */}
      <div className="w-full lg:w-3/5 lg:pr-6 mb-6 lg:mb-0">
        <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-heading font-bold text-2xl">{
              selectedDestination ? selectedDestination.name : query
            }</h2>
            <div className="flex space-x-3">
              <button 
                className={`view-toggle px-4 py-1 rounded-full text-sm ${
                  viewMode === 'map' ? 'bg-[#8a2be2] text-white' : 'bg-white text-[#333333] border border-gray-300'
                }`}
                onClick={() => setViewMode('map')}
              >
                <i className="fas fa-map-marked-alt mr-1"></i> Map
              </button>
              <button 
                className={`view-toggle px-4 py-1 rounded-full text-sm ${
                  viewMode === 'list' ? 'bg-[#8a2be2] text-white' : 'bg-white text-[#333333] border border-gray-300'
                }`}
                onClick={() => setViewMode('list')}
              >
                <i className="fas fa-list mr-1"></i> List
              </button>
            </div>
          </div>
          
          {isLoading ? (
            <div className="h-96 rounded-lg bg-gray-100 animate-pulse flex items-center justify-center">
              <div className="text-gray-400">
                <i className="fas fa-spinner fa-spin text-4xl"></i>
              </div>
            </div>
          ) : error ? (
            <div className="h-96 rounded-lg bg-red-50 flex items-center justify-center">
              <div className="text-red-500 text-center px-4">
                <i className="fas fa-exclamation-circle text-3xl mb-2"></i>
                <p>Failed to load map data. Please try again later.</p>
              </div>
            </div>
          ) : viewMode === 'map' ? (
            <Map 
              destinations={destinations || []} 
              selectedDestination={selectedDestination}
              onSelectDestination={setSelectedDestination}
            />
          ) : (
            <div className="h-96 rounded-lg bg-gray-50 overflow-auto">
              {isLoading ? (
                Array(3).fill(0).map((_, index) => (
                  <div key={index} className="p-4 border-b border-gray-100 animate-pulse">
                    <div className="flex items-start">
                      <div className="w-16 h-16 bg-gray-200 rounded mr-3 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : destinations?.map(destination => (
                <div 
                  key={destination.id}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedDestination?.id === destination.id ? 'bg-purple-50' : 'hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedDestination(destination)}
                >
                  <div className="flex items-start">
                    <div className="w-16 h-16 rounded overflow-hidden mr-3 flex-shrink-0">
                      <img 
                        src={destination.image} 
                        alt={destination.name} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{destination.name}</h3>
                      <p className="text-sm text-gray-500">{destination.country}</p>
                      <div className="mt-1 flex items-center">
                        <div className={`h-2 w-2 rounded-full ${
                          destination.safetyScore >= 80 ? 'bg-green-500' : destination.safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        } mr-1`}></div>
                        <span className="text-sm font-medium">{destination.safetyScore} Safety Score</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {destinations?.length === 0 && (
                <div className="h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <i className="fas fa-search text-3xl mb-2"></i>
                    <p>No destinations found for "{query}"</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        <FilterButtons />
      </div>
      
      {/* Right Sidebar (40% on desktop) */}
      <div className="w-full lg:w-2/5">
        {selectedDestination ? (
          <>
            <SafetyScore destination={selectedDestination} />
            <SafetySentiment destination={selectedDestination} />
            <Recommendations destinationId={selectedDestination.id} />
          </>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow-sm mb-4 text-center text-gray-500">
            <i className="fas fa-map-marker-alt text-4xl mb-3 text-[#8a2be2] opacity-50"></i>
            <p>Select a destination to view safety details and recommendations</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
