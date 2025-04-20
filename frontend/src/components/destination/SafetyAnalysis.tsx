import React from 'react';
import { Destination } from '@/lib/types';
import { getSafetyColor, SAFETY_INDICATORS } from '@/lib/constants';

interface SafetyAnalysisProps {
  destination: Destination;
}

const SafetyAnalysis: React.FC<SafetyAnalysisProps> = ({ destination }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Left column */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Detailed Safety Assessment</h3>
        
        {/* Safety Score Visualization */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold">Overall Safety</span>
            <span className={`text-sm font-semibold text-${getSafetyColor(destination.safetyScore)}`}>
              {destination.safetyScore}/100
            </span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r from-${getSafetyColor(destination.safetyScore)} to-${getSafetyColor(destination.safetyScore)}/80`} 
              style={{ width: `${destination.safetyScore}%` }}
            ></div>
          </div>
        </div>
        
        {/* Individual Metrics */}
        <div className="space-y-4">
          {SAFETY_INDICATORS.map((indicator) => {
            const score = destination[indicator.key as keyof Destination] as number;
            const color = getSafetyColor(score);
            
            return (
              <div key={indicator.key}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <i className={`fas ${indicator.icon} text-${color} mr-2`}></i>
                    <span className="text-sm font-semibold">{indicator.label}</span>
                  </div>
                  <span className={`text-sm font-semibold text-${color}`}>{score}/100</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full bg-${color}`} style={{ width: `${score}%` }}></div>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {indicator.key === 'walkability' && score >= 80 && 'Very walkable with well-lit streets in most areas'}
                  {indicator.key === 'walkability' && score >= 60 && score < 80 && 'Moderately walkable with some areas requiring caution'}
                  {indicator.key === 'walkability' && score < 60 && 'Limited walkability, ride-sharing or taxis recommended'}
                  
                  {indicator.key === 'publicTransport' && score >= 80 && 'Extensive public transportation with good security'}
                  {indicator.key === 'publicTransport' && score >= 60 && score < 80 && 'Adequate public transport with varying reliability'}
                  {indicator.key === 'publicTransport' && score < 60 && 'Limited public transportation options'}
                  
                  {indicator.key === 'harassmentLevel' && score >= 80 && 'Low incidence of street harassment'}
                  {indicator.key === 'harassmentLevel' && score >= 60 && score < 80 && 'Moderate street harassment, especially in crowded areas'}
                  {indicator.key === 'harassmentLevel' && score < 60 && 'Higher levels of harassment, extra caution advised'}
                  
                  {indicator.key === 'pettyCrime' && score >= 80 && 'Low risk of petty crime'}
                  {indicator.key === 'pettyCrime' && score >= 60 && score < 80 && 'Watch for pickpocketing in tourist areas'}
                  {indicator.key === 'pettyCrime' && score < 60 && 'Higher risk of petty theft, secure valuables carefully'}
                  
                  {indicator.key === 'medicalAccess' && score >= 80 && 'Excellent medical facilities available 24/7'}
                  {indicator.key === 'medicalAccess' && score >= 60 && score < 80 && 'Good medical services with English-speaking staff'}
                  {indicator.key === 'medicalAccess' && score < 60 && 'Limited medical facilities, travel insurance advised'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Right column */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Safety Sentiment Analysis</h3>
        
        {/* Sentiment visualization */}
        <div className="bg-[#f5f5f7] p-4 rounded-lg mb-4">
          <div className="flex justify-between mb-3">
            <span className="text-sm font-semibold text-success">Positive</span>
            <span className="text-sm font-semibold text-danger">Negative</span>
          </div>
          
          <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-success to-warning" 
              style={{ width: `${destination.sentimentAnalysis.positive}%` }}
            ></div>
            <div 
              className="absolute top-0 left-0 h-full bg-gray-200" 
              style={{ left: `${destination.sentimentAnalysis.positive}%`, width: `${100 - destination.sentimentAnalysis.positive}%` }}
            ></div>
            <div 
              className="absolute top-0 left-0 w-1 h-full bg-gray-800" 
              style={{ left: `${destination.sentimentAnalysis.positive}%` }}
            ></div>
          </div>
          
          <div className="text-sm text-center text-gray-600">
            {destination.sentimentAnalysis.positive}% of reviewers reported positive safety experiences
          </div>
        </div>
        
        {/* Word cloud */}
        <div className="bg-[#f5f5f7] p-4 rounded-lg mb-4">
          <h4 className="font-semibold text-sm mb-3">Most Mentioned Safety Terms</h4>
          
          <div className="flex flex-wrap justify-center">
            {destination.sentimentAnalysis.terms.map((term, index) => {
              // Determine term styling based on position in array
              const sizes = ['text-2xl', 'text-xl', 'text-lg', 'text-base', 'text-sm', 'text-xs'];
              const colors = [
                'text-[#8a2be2]', 'text-[#20B2AA]', 'text-[#8a2be2]', 
                'text-[#20B2AA]', 'text-gray-500', 'text-warning'
              ];
              
              const size = sizes[Math.min(index, sizes.length - 1)];
              const color = colors[Math.min(index, colors.length - 1)];
              const weight = index < 2 ? 'font-semibold' : 'font-normal';
              
              return (
                <span key={index} className={`${color} ${size} ${weight} m-1`}>
                  {term}
                </span>
              );
            })}
          </div>
        </div>
        
        {/* Neighborhood safety */}
        <div>
          <h4 className="font-semibold text-sm mb-3">Neighborhood Safety Ratings</h4>
          
          <div className="space-y-3">
            {destination.neighborhoods.map((neighborhood, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm">{neighborhood.name}</span>
                  <div className="flex">
                    {/* Generate star ratings based on safety score */}
                    {[...Array(5)].map((_, i) => {
                      const starValue = (i + 1) * 20;
                      return (
                        <i 
                          key={i} 
                          className={`${
                            neighborhood.safety >= starValue 
                              ? 'fas fa-star text-yellow-400' 
                              : neighborhood.safety >= starValue - 10 
                                ? 'fas fa-star-half-alt text-yellow-400' 
                                : 'fas fa-star text-gray-300'
                          } text-xs`}
                        ></i>
                      );
                    })}
                  </div>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-${getSafetyColor(neighborhood.safety)}`} 
                    style={{ width: `${neighborhood.safety}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyAnalysis;
