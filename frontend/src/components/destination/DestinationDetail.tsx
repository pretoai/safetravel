import React, { useState } from 'react';
import { Destination } from '@/lib/types';
import { getSafetyColor } from '@/lib/constants';
import { useQuery } from '@tanstack/react-query';
import SafetyAnalysis from './SafetyAnalysis';
import { apiRequest } from '@/lib/queryClient';

interface DestinationDetailProps {
  destination: Destination;
}

const DestinationDetail: React.FC<DestinationDetailProps> = ({ destination }) => {
  const [activeTab, setActiveTab] = useState('safety');
  const safetyColor = getSafetyColor(destination.safetyScore);
  
  const { data: accommodations } = useQuery({
    queryKey: [`/api/destinations/${destination.id}/accommodations`],
  });
  
  const { data: activities } = useQuery({
    queryKey: [`/api/destinations/${destination.id}/activities`],
  });
  
  const handleSave = async () => {
    try {
      await apiRequest('POST', '/api/saved', {
        itemType: 'destination',
        itemId: destination.id
      });
      // Show success notification here
    } catch (error) {
      // Show error notification here
      console.error('Failed to save destination', error);
    }
  };
  
  const handleShare = () => {
    // In a real app, this would open a share dialog
    if (navigator.share) {
      navigator.share({
        title: `Safety guide for ${destination.name}`,
        text: `Check out the safety information for ${destination.name} on Preto.ai`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(window.location.href);
      // Show success notification here
    }
  };
  
  return (
    <section className="container mx-auto px-4 py-6">
      {/* Destination Header */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="relative h-64 md:h-80">
          <img 
            src={destination.image}
            alt={`${destination.name} Skyline`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h1 className="font-heading font-bold text-3xl md:text-4xl mb-2">{destination.name}</h1>
            <p className="text-xl md:text-2xl opacity-90">{destination.country}</p>
          </div>
          <div className="absolute top-6 right-6 flex items-center bg-white rounded-full py-2 px-4 shadow-lg">
            <div className={`h-4 w-4 rounded-full bg-${safetyColor} mr-2`}></div>
            <span className="text-lg font-bold">{destination.safetyScore}</span>
            <span className="text-gray-500 text-sm ml-1">/100</span>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-6">
            <button 
              className="bg-[#8a2be2] text-white py-2 px-6 rounded-full text-sm font-semibold"
              onClick={handleSave}
            >
              <i className="fas fa-bookmark mr-1"></i> Save
            </button>
            <button 
              className="bg-white border border-gray-300 py-2 px-6 rounded-full text-sm font-semibold"
              onClick={handleShare}
            >
              <i className="fas fa-share-alt mr-1"></i> Share
            </button>
            <button className="bg-white border border-gray-300 py-2 px-6 rounded-full text-sm font-semibold">
              <i className="fas fa-download mr-1"></i> Download Report
            </button>
          </div>
          
          <div className="mb-6">
            <h2 className="font-heading font-semibold text-xl mb-3">Safety Overview</h2>
            <p className="text-gray-600">{destination.description}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            <div className="p-3 rounded-lg bg-[#f5f5f7]">
              <div className={`text-${getSafetyColor(destination.walkability)} mb-1`}>
                <i className="fas fa-walking text-2xl"></i>
              </div>
              <p className="text-sm font-semibold">
                {destination.walkability >= 80 ? 'High' : destination.walkability >= 60 ? 'Medium' : 'Low'} Walkability
              </p>
            </div>
            
            <div className="p-3 rounded-lg bg-[#f5f5f7]">
              <div className={`text-${getSafetyColor(destination.publicTransport)} mb-1`}>
                <i className="fas fa-subway text-2xl"></i>
              </div>
              <p className="text-sm font-semibold">
                {destination.publicTransport >= 80 ? 'Excellent' : destination.publicTransport >= 60 ? 'Good' : 'Limited'} Transit
              </p>
            </div>
            
            <div className="p-3 rounded-lg bg-[#f5f5f7]">
              <div className={`text-${getSafetyColor(destination.harassmentLevel)} mb-1`}>
                <i className="fas fa-user-shield text-2xl"></i>
              </div>
              <p className="text-sm font-semibold">
                {destination.harassmentLevel >= 80 ? 'Low' : destination.harassmentLevel >= 60 ? 'Moderate' : 'High'} Harassment
              </p>
            </div>
            
            <div className="p-3 rounded-lg bg-[#f5f5f7]">
              <div className={`text-${getSafetyColor(destination.pettyCrime)} mb-1`}>
                <i className="fas fa-shield-alt text-2xl"></i>
              </div>
              <p className="text-sm font-semibold">
                {destination.pettyCrime >= 80 ? 'Low' : destination.pettyCrime >= 60 ? 'Moderate' : 'High'} Crime
              </p>
            </div>
            
            <div className="p-3 rounded-lg bg-[#f5f5f7]">
              <div className={`text-${getSafetyColor(destination.medicalAccess)} mb-1`}>
                <i className="fas fa-hospital text-2xl"></i>
              </div>
              <p className="text-sm font-semibold">
                {destination.medicalAccess >= 80 ? 'Excellent' : destination.medicalAccess >= 60 ? 'Good' : 'Limited'} Healthcare
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabbed Content */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="border-b border-gray-200 mb-6">
          <div className="flex overflow-x-auto scrollbar-hidden">
            <button 
              className={`detail-tab whitespace-nowrap py-3 px-6 border-b-2 font-semibold ${
                activeTab === 'safety' 
                  ? 'border-[#8a2be2] text-[#8a2be2]' 
                  : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('safety')}
            >
              Safety Analysis
            </button>
            <button 
              className={`detail-tab whitespace-nowrap py-3 px-6 border-b-2 font-semibold ${
                activeTab === 'accommodations' 
                  ? 'border-[#8a2be2] text-[#8a2be2]' 
                  : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('accommodations')}
            >
              Accommodations
            </button>
            <button 
              className={`detail-tab whitespace-nowrap py-3 px-6 border-b-2 font-semibold ${
                activeTab === 'transport' 
                  ? 'border-[#8a2be2] text-[#8a2be2]' 
                  : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('transport')}
            >
              Transportation
            </button>
            <button 
              className={`detail-tab whitespace-nowrap py-3 px-6 border-b-2 font-semibold ${
                activeTab === 'activities' 
                  ? 'border-[#8a2be2] text-[#8a2be2]' 
                  : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('activities')}
            >
              Activities
            </button>
            <button 
              className={`detail-tab whitespace-nowrap py-3 px-6 border-b-2 font-semibold ${
                activeTab === 'emergency' 
                  ? 'border-[#8a2be2] text-[#8a2be2]' 
                  : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('emergency')}
            >
              Emergency Resources
            </button>
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="detail-tab-content">
          {activeTab === 'safety' && (
            <SafetyAnalysis destination={destination} />
          )}
          
          {activeTab === 'accommodations' && (
            <div className="text-center py-8">
              <i className="fas fa-bed text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Accommodations Coming Soon</h3>
              <p className="text-gray-500">We're working on adding detailed accommodation information.</p>
            </div>
          )}
          
          {activeTab === 'transport' && (
            <div className="text-center py-8">
              <i className="fas fa-subway text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Transportation Details Coming Soon</h3>
              <p className="text-gray-500">We're working on adding detailed transportation information.</p>
            </div>
          )}
          
          {activeTab === 'activities' && (
            <div className="text-center py-8">
              <i className="fas fa-hiking text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Activities Coming Soon</h3>
              <p className="text-gray-500">We're working on adding detailed activities information.</p>
            </div>
          )}
          
          {activeTab === 'emergency' && (
            <div className="text-center py-8">
              <i className="fas fa-first-aid text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Emergency Resources Coming Soon</h3>
              <p className="text-gray-500">We're working on adding detailed emergency resources information.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Recommendations Section */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6" id="recommendations">
        <h2 className="font-heading font-semibold text-xl mb-6">Recommended for Solo Female Travelers</h2>
        
        {(!accommodations || accommodations.length === 0) && (!activities || activities.length === 0) ? (
          <div className="text-center py-8">
            <i className="fas fa-heart text-4xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Recommendations Coming Soon</h3>
            <p className="text-gray-500">We're working on curating the best recommendations for this destination.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Accommodations */}
            {accommodations?.slice(0, 2).map((accommodation: any) => (
              <div key={accommodation.id} className="bg-[#f5f5f7] rounded-xl overflow-hidden">
                <div className="relative h-48">
                  <img 
                    src={accommodation.image}
                    alt={accommodation.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-0 right-0 m-3">
                    <div className="flex items-center bg-white rounded-full py-1 px-3 shadow-sm">
                      <div className={`h-3 w-3 rounded-full bg-${getSafetyColor(accommodation.safetyScore)} mr-2`}></div>
                      <span className="text-sm font-semibold">{accommodation.safetyScore}</span>
                    </div>
                  </div>
                  <button 
                    className="absolute top-0 right-12 m-3 bg-white rounded-full p-2 shadow-sm text-gray-400 hover:text-[#8a2be2]"
                    aria-label="Save accommodation"
                  >
                    <i className="far fa-heart"></i>
                  </button>
                </div>
                <div className="p-4">
                  <div className="mb-2">
                    <h3 className="font-heading font-semibold text-lg">{accommodation.name}</h3>
                    <p className="text-sm text-gray-500">{accommodation.area} • {accommodation.priceRange}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {accommodation.features.map((feature: string, index: number) => (
                      <span key={index} className="bg-[#20B2AA] bg-opacity-10 text-[#20B2AA] py-1 px-2 rounded-full text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{accommodation.description}</p>
                  <a href="#" className="text-[#8a2be2] text-sm font-semibold hover:underline">More Details</a>
                </div>
              </div>
            ))}
            
            {/* Activities */}
            {activities?.slice(0, 1).map((activity: any) => (
              <div key={activity.id} className="bg-[#f5f5f7] rounded-xl overflow-hidden">
                <div className="relative h-48">
                  <img 
                    src={activity.image}
                    alt={activity.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-0 right-0 m-3">
                    <div className="flex items-center bg-white rounded-full py-1 px-3 shadow-sm">
                      <div className={`h-3 w-3 rounded-full bg-${getSafetyColor(activity.safetyScore)} mr-2`}></div>
                      <span className="text-sm font-semibold">{activity.safetyScore}</span>
                    </div>
                  </div>
                  <button 
                    className="absolute top-0 right-12 m-3 bg-white rounded-full p-2 shadow-sm text-gray-400 hover:text-[#8a2be2]"
                    aria-label="Save activity"
                  >
                    <i className="far fa-heart"></i>
                  </button>
                </div>
                <div className="p-4">
                  <div className="mb-2">
                    <h3 className="font-heading font-semibold text-lg">{activity.name}</h3>
                    <p className="text-sm text-gray-500">{activity.area} • {activity.priceRange}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {activity.features.map((feature: string, index: number) => (
                      <span key={index} className="bg-[#20B2AA] bg-opacity-10 text-[#20B2AA] py-1 px-2 rounded-full text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                  <a href="#" className="text-[#8a2be2] text-sm font-semibold hover:underline">More Details</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DestinationDetail;
