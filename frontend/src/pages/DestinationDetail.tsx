import React, { useState, useEffect } from 'react';
import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import DestinationDetail from '@/components/destination/DestinationDetail';

const DestinationDetailPage: React.FC = () => {
  const { id } = useParams();
  const destinationId = parseInt(id);
  
  const { data: destination, isLoading, error } = useQuery({
    queryKey: [`/api/destinations/${destinationId}`],
    enabled: !!destinationId && !isNaN(destinationId),
  });
  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="text-[#8a2be2] text-center">
          <i className="fas fa-spinner fa-spin text-4xl mb-3"></i>
          <p>Loading destination details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !destination) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-red-50 text-red-600 p-8 rounded-xl text-center max-w-2xl mx-auto">
          <i className="fas fa-exclamation-circle text-4xl mb-4"></i>
          <h2 className="text-2xl font-bold mb-3">Destination Not Found</h2>
          <p>We couldn't find the destination you're looking for. It may have been removed or doesn't exist.</p>
        </div>
      </div>
    );
  }
  
  return (
    <DestinationDetail destination={destination} />
  );
};

export default DestinationDetailPage;
