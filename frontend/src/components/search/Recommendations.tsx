import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { Accommodation, Activity } from '@/lib/types';

interface RecommendationsProps {
  destinationId: number;
}

const Recommendations: React.FC<RecommendationsProps> = ({ destinationId }) => {
  const { data: accommodations, isLoading: isLoadingAccommodations } = useQuery({
    queryKey: [`/api/destinations/${destinationId}/accommodations`],
    enabled: !!destinationId,
  });

  const { data: activities, isLoading: isLoadingActivities } = useQuery({
    queryKey: [`/api/destinations/${destinationId}/activities`],
    enabled: !!destinationId,
  });

  const isLoading = isLoadingAccommodations || isLoadingActivities;
  const hasData = (accommodations && accommodations.length > 0) || (activities && activities.length > 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-heading font-semibold text-lg">Recommended Places</h3>
        <Link href={`/destination/${destinationId}#recommendations`}>
          <a className="text-[#8a2be2] text-sm font-semibold">View All</a>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex border-b border-gray-100 pb-4">
              <div className="w-24 h-24 rounded-lg bg-gray-200 mr-4 flex-shrink-0"></div>
              <div className="flex-grow">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                <div className="flex space-x-2">
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : !hasData ? (
        <div className="text-center text-gray-500 py-8">
          <i className="fas fa-map-marker-alt text-3xl mb-2 opacity-30"></i>
          <p>No recommendations available for this destination yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Accommodations */}
          {accommodations?.slice(0, 2).map((accommodation: Accommodation) => (
            <div key={accommodation.id} className="flex border-b border-gray-100 pb-4">
              <div className="w-24 h-24 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                <img
                  src={accommodation.image}
                  alt={accommodation.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center mb-1">
                  <h4 className="font-semibold text-base mr-2">{accommodation.name}</h4>
                  <div className="flex items-center bg-success bg-opacity-10 rounded-full py-0.5 px-2">
                    <span className="text-xs font-semibold text-success">{accommodation.safetyScore}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-1">{accommodation.area} • {accommodation.priceRange}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {accommodation.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className="bg-[#20B2AA] bg-opacity-10 text-[#20B2AA] py-0.5 px-2 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Activities */}
          {activities?.slice(0, 1).map((activity: Activity) => (
            <div key={activity.id} className="flex">
              <div className="w-24 h-24 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center mb-1">
                  <h4 className="font-semibold text-base mr-2">{activity.name}</h4>
                  <div className="flex items-center bg-success bg-opacity-10 rounded-full py-0.5 px-2">
                    <span className="text-xs font-semibold text-success">{activity.safetyScore}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-1">{activity.area} • {activity.priceRange}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {activity.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className="bg-[#20B2AA] bg-opacity-10 text-[#20B2AA] py-0.5 px-2 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;