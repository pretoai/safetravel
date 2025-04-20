import React from 'react';
import { Activity } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Clock, MapPin, Shield, Sun, Moon, Users, Info, ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActivityCardProps {
  activity: Activity;
  isSaved?: boolean;
  onSave?: (id: number) => void;
  onAddToItinerary?: (activity: Activity) => void;
  className?: string;
}

export default function ActivityCard({ 
  activity, 
  isSaved = false, 
  onSave, 
  onAddToItinerary,
  className
}: ActivityCardProps) {
  const { 
    id, 
    name, 
    area, 
    priceRange, 
    image, 
    safetyScore, 
    features, 
    description 
  } = activity;

  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'bg-green-500 text-white';
    if (score >= 60) return 'bg-yellow-500 text-white';
    return 'bg-red-500 text-white';
  };

  const formatDescription = (text: string) => {
    return text.length > 100 ? `${text.substring(0, 100)}...` : text;
  };

  // Determine day/night safety
  const getDayNightBadge = () => {
    if (features.includes('Day Activity')) {
      return (
        <Badge variant="outline" className="text-xs bg-blue-50 border-blue-200">
          <Sun className="h-3 w-3 mr-1 text-blue-500" />
          Safe during day
        </Badge>
      );
    } else if (features.includes('Night Activity')) {
      return (
        <Badge variant="outline" className="text-xs bg-indigo-50 border-indigo-200">
          <Moon className="h-3 w-3 mr-1 text-indigo-500" />
          Safe at night
        </Badge>
      );
    }
    return null;
  };

  const getGroupBadge = () => {
    if (features.includes('Group Recommended')) {
      return (
        <Badge variant="outline" className="text-xs bg-purple-50 border-purple-200">
          <Users className="h-3 w-3 mr-1 text-purple-500" />
          Group recommended
        </Badge>
      );
    }
    return null;
  };

  return (
    <Card className={cn("transition-all hover:shadow-md overflow-hidden h-full flex flex-col", className)}>
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-40 object-cover"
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
        <CardDescription className="flex items-center gap-1">
          {priceRange}
          <span className="mx-1">•</span>
          <Clock className="h-3 w-3" />
          <span className="text-xs">
            {features.includes('Half Day') ? '~3 hours' : 
             features.includes('Full Day') ? '~6 hours' : '~2 hours'}
          </span>
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            {formatDescription(description)}
          </p>
          
          <div className="flex flex-wrap gap-1">
            {getDayNightBadge()}
            {getGroupBadge()}
            {features
              .filter(f => 
                !['Day Activity', 'Night Activity', 'Group Recommended', 'Half Day', 'Full Day'].includes(f)
              )
              .slice(0, 2)
              .map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))
            }
            {features.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{features.length - 4} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between pt-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm">
                <Info className="h-4 w-4 mr-1" />
                Safety Details
              </Button>
            </TooltipTrigger>
            <TooltipContent className="w-64 p-3">
              <div className="space-y-2">
                <p className="font-medium text-sm">Safety Information:</p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-center">
                    <Shield className="h-3 w-3 mr-1 text-green-500" />
                    Official tour guides
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-3 w-3 mr-1 text-green-500" />
                    Well-traversed area
                  </li>
                  {features.includes('Night Activity') && (
                    <li className="flex items-center">
                      <Moon className="h-3 w-3 mr-1 text-indigo-500" />
                      Safe after dark
                    </li>
                  )}
                  {features.includes('Group Recommended') && (
                    <li className="flex items-center">
                      <Users className="h-3 w-3 mr-1 text-purple-500" />
                      Best experienced in groups
                    </li>
                  )}
                </ul>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <Button 
          size="sm" 
          className="text-xs"
          onClick={() => onAddToItinerary && onAddToItinerary(activity)}
        >
          Add to Itinerary
          <ArrowRight className="h-3 w-3 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}