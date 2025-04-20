import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getPopularDestinations, searchLocations, PopularDestination, SearchLocation } from '@/lib/api';

const HeroSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [_, setLocation] = useLocation();
  
  const { data: popularDestinations = [] } = useQuery<PopularDestination[]>({
    queryKey: ['popularDestinations'],
    queryFn: getPopularDestinations
  });

  // Search as user types
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) {
        setIsSearching(true);
        const results = await searchLocations(searchQuery);
        setSearchResults(results);
        setIsSearching(false);
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search/${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handlePopularDestinationClick = (destination: string) => {
    setLocation(`/search/${encodeURIComponent(destination)}`);
  };

  return (
    <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] rounded-2xl p-8 md:p-12 text-white mb-12 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 opacity-10">
        {/* Decorative background element */}
        <div className="text-[300px] font-bold">✈</div>
      </div>
      
      <div className="max-w-3xl relative z-10">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
          Travel With Confidence, Journey Safely
        </h1>
        
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Your AI-powered safety companion for solo travelers. Get location-based safety insights, 
          accommodation recommendations, and activity suggestions tailored for your peace of mind.
        </p>
        
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search destinations (e.g., Paris, Barcelona)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white text-gray-800 h-12 rounded-full w-full"
              />
              
              {/* Search results dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute z-20 bg-white rounded-lg shadow-lg w-full mt-1 max-h-60 overflow-y-auto">
                  {searchResults.map(location => (
                    <div 
                      key={location.id}
                      className="p-3 hover:bg-gray-100 cursor-pointer text-gray-800 border-b border-gray-100"
                      onClick={() => {
                        setLocation(`/destination/${location.id}`);
                        setSearchResults([]);
                        setSearchQuery('');
                      }}
                    >
                      <div className="font-semibold">{location.name}</div>
                      <div className="text-sm text-gray-500">{location.country}</div>
                    </div>
                  ))}
                </div>
              )}
              
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>
            <Button 
              type="submit" 
              className="h-12 px-6 bg-white hover:bg-gray-100 text-[#8a2be2] font-bold rounded-full"
            >
              Find Safety Info
            </Button>
          </div>
        </form>
        
        <div>
          <p className="text-white/80 mb-2 text-sm">Popular destinations:</p>
          <div className="flex flex-wrap gap-2">
            {popularDestinations.slice(0, 5).map((destination) => (
              <Button
                key={destination.id}
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-full text-sm py-1"
                onClick={() => handlePopularDestinationClick(destination.name)}
              >
                {destination.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;