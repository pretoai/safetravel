import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  Building, 
  ActivitySquare, 
  Bookmark 
} from 'lucide-react';

const features = [
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: "Find Destinations",
    description: "Search for cities worldwide and get detailed safety information tailored for solo female travelers."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Safety Scores",
    description: "View comprehensive safety ratings for neighborhoods, accommodations, and activities."
  },
  {
    icon: <MapPin className="h-8 w-8 text-primary" />,
    title: "Neighborhood Analysis",
    description: "Explore detailed breakdowns of different neighborhoods' safety levels within each destination."
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    title: "Safe Accommodations",
    description: "Discover women-friendly hotels, hostels, and rentals with strong safety records and features."
  },
  {
    icon: <ActivitySquare className="h-8 w-8 text-primary" />,
    title: "Vetted Activities",
    description: "Browse activities and experiences rated for solo female traveler safety and enjoyment."
  },
  {
    icon: <Bookmark className="h-8 w-8 text-primary" />,
    title: "Save Favorites",
    description: "Save your preferred destinations, accommodations, and activities for future trip planning."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <div className="my-16">
      <div className="text-center mb-12">
        <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">How Preto.ai Works</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Your AI-powered safety companion that helps solo travelers make informed decisions with comprehensive safety insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;