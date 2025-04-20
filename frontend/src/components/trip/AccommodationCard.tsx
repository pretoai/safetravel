import React from 'react';
import { Link } from 'wouter';
import { Accommodation } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Heart, MapPin, Shield, Star, Info, ArrowRight, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccommodationCardProps {
  accommodation: Accommodation;
  isSaved?: boolean;
  onSave?: (id: number) => void;
  onAddToItinerary?: (accommodation: Accommodation) => void;
  className?: string;
}

export default function AccommodationCard({ 
  accommodation, 
  isSaved = false, 
  onSave, 
  onAddToItinerary,
  className
}: AccommodationCardProps) {
  const { 
    id, 
    name, 
    area, 
    priceRange, 
    image, 
    safetyScore, 
    features, 
    description 
  } = accommodation;

  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'bg-green-500 text-white';
    if (score >= 60) return 'bg-yellow-500 text-white';
    return 'bg-red-500 text-white';
  };

  const formatDescription = (text: string) => {
    return text.length > 120 ? `${text.substring(0, 120)}...` : text;
  };

  return (
    <Card className={cn("transition-all hover:shadow-md overflow-hidden h-full flex flex-col", className)}>
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <Badge 
            className={cn("px-2 py-1 text-xs font-bold", getSafetyColor(safetyScore))}
          >
            <Shield className="h-3 w-3 mr-1" />
            {safetyScore}
          </Badge>
          
          <Button 
            variant="secondary" 
            size="icon" 
            className="h-8 w-8 rounded-full bg-white/90 text-gray-700 hover:text-primary hover:bg-white"
            onClick={() => onSave && onSave(id)}
          >
            {isSaved ? (
              <BookmarkCheck className="h-4 w-4 text-primary" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <div className="flex items-center text-white">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{area}</span>
          </div>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{priceRange}</CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            {formatDescription(description)}
          </p>
          
          <div className="flex flex-wrap gap-1">
            {features.map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between pt-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm">
                <Info className="h-4 w-4 mr-1" />
                Details
              </Button>
            </TooltipTrigger>
            <TooltipContent className="w-64 p-3">
              <div className="space-y-2">
                <p className="font-medium text-sm">Safety Features:</p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-center">
                    <Shield className="h-3 w-3 mr-1 text-green-500" />
                    24/7 Security Staff
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-3 w-3 mr-1 text-green-500" />
                    Secured Entry
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-3 w-3 mr-1 text-green-500" />
                    Well-lit Surroundings
                  </li>
                  <li className="flex items-center">
                    <Clock className="h-3 w-3 mr-1 text-green-500" />
                    15 min walk to transit
                  </li>
                </ul>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <Button 
          size="sm" 
          className="text-xs"
          onClick={() => onAddToItinerary && onAddToItinerary(accommodation)}
        >
          Add to Itinerary
          <ArrowRight className="h-3 w-3 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}