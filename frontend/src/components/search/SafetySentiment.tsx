import React from 'react';
import { Destination } from '@/lib/types';

interface SafetySentimentProps {
  destination: Destination;
}

const SafetySentiment: React.FC<SafetySentimentProps> = ({ destination }) => {
  const { sentimentAnalysis } = destination;
  const positivePercentage = sentimentAnalysis.positive;
  
  // Determine appropriate sizes for word cloud terms
  const getTermSize = (index: number): string => {
    const sizes = ['text-2xl', 'text-xl', 'text-lg', 'text-base', 'text-sm', 'text-xs'];
    return sizes[Math.min(index, sizes.length - 1)];
  };
  
  // Determine appropriate colors for word cloud terms
  const getTermColor = (index: number): string => {
    const colors = [
      'text-[#8a2be2]', 'text-[#20B2AA]', 'text-[#8a2be2]', 
      'text-[#20B2AA]', 'text-gray-500', 'text-warning'
    ];
    return colors[Math.min(index, colors.length - 1)];
  };
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-4 transition-all duration-300 ease-in-out hover:shadow-md">
      <h3 className="font-heading font-semibold text-lg mb-3">Safety Sentiment</h3>
      
      {/* Word Cloud */}
      <div className="bg-[#f5f5f7] p-3 rounded-lg mb-4 flex flex-wrap justify-center">
        {sentimentAnalysis.terms.map((term, index) => (
          <span 
            key={index} 
            className={`${getTermColor(index)} ${getTermSize(index)} m-1 font-${index < 2 ? 'semibold' : 'normal'}`}
          >
            {term}
          </span>
        ))}
      </div>
      
      <p className="text-sm text-gray-600">
        Based on analysis of thousands of reviews, {destination.name} is generally perceived as 
        {positivePercentage >= 80 ? ' very safe' : positivePercentage >= 60 ? ' moderately safe' : ' less safe'} 
        for solo female travelers, with 
        {positivePercentage >= 80 ? ' few' : ' some'} concerns related to certain neighborhoods after dark.
      </p>
    </div>
  );
};

export default SafetySentiment;
