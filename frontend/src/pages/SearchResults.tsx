import React, { useState, useEffect } from 'react';
import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import SearchResults from '@/components/search/SearchResults';

const SearchResultsPage: React.FC = () => {
  const { query } = useParams();
  const decodedQuery = query ? decodeURIComponent(query) : '';
  
  const { data: destinations, isLoading, error } = useQuery({
    queryKey: ['/api/destinations/search', { q: decodedQuery }],
    enabled: !!decodedQuery,
  });
  
  // if query is 'all', fetch all destinations
  const { data: allDestinations, isLoading: isLoadingAll, error: errorAll } = useQuery({
    queryKey: ['/api/destinations'],
    enabled: decodedQuery === 'all',
  });
  
  const resultData = decodedQuery === 'all' ? allDestinations : destinations;
  const isLoadingData = decodedQuery === 'all' ? isLoadingAll : isLoading;
  const errorData = decodedQuery === 'all' ? errorAll : error;
  
  return (
    <div className="container mx-auto px-4 py-6">
      <SearchResults 
        query={decodedQuery === 'all' ? 'All Destinations' : decodedQuery}
        destinations={resultData}
        isLoading={isLoadingData}
        error={errorData}
      />
    </div>
  );
};

export default SearchResultsPage;
