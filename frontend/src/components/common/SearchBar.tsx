import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { POPULAR_DESTINATIONS } from '@/lib/constants';

const SearchBar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [, navigate] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm.trim())}`);
      setIsOpen(false);
    }
  };
  
  const handleDestinationClick = (destination: string) => {
    navigate(`/search/${encodeURIComponent(destination)}`);
    setSearchTerm(destination);
    setIsOpen(false);
  };
  
  return (
    <div className="relative" ref={dropdownRef}>
      <form onSubmit={handleSearch}>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search for a destination..." 
            className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8a2be2] focus:border-transparent"
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
          />
          <button 
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#8a2be2]"
          >
            <i className="fas fa-search"></i>
          </button>
        </div>
      </form>
      
      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute w-full mt-1 bg-white rounded-md shadow-lg z-20">
          <div className="p-2 border-b border-gray-100">
            <p className="text-xs text-gray-500 font-semibold">POPULAR DESTINATIONS</p>
          </div>
          
          {POPULAR_DESTINATIONS
            .filter(destination => 
              `${destination.name} ${destination.country}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
              !searchTerm
            )
            .slice(0, 5)
            .map(destination => (
              <div 
                key={destination.id}
                className="py-2 px-3 hover:bg-[#f5f5f7] cursor-pointer"
                onClick={() => handleDestinationClick(`${destination.name}, ${destination.country}`)}
              >
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt text-[#20B2AA] mr-2"></i>
                  <span>{destination.name}, {destination.country}</span>
                </div>
              </div>
            ))}
            
          {searchTerm && !POPULAR_DESTINATIONS.some(d => 
            `${d.name} ${d.country}`.toLowerCase().includes(searchTerm.toLowerCase())
          ) && (
            <div className="py-2 px-3 hover:bg-[#f5f5f7] cursor-pointer" onClick={handleSearch}>
              <div className="flex items-center">
                <i className="fas fa-search text-[#20B2AA] mr-2"></i>
                <span>Search for "{searchTerm}"</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
