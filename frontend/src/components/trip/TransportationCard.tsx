import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Clock, MapPin, Shield, Info, ArrowRight, Car, Bus, Train, 
  Plane, Bike, Users, Sun, Moon, DollarSign, Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TransportationOption {
  id: number;
  type: 'taxi' | 'rideshare' | 'bus' | 'train' | 'subway' | 'rental' | 'bike' | 'walk' | 'plane' | 'ferry';
  name: string;
  description: string;
  price: string;
  duration: string;
  safetyScore: number;
  timeOfDay: string[]; // 'day', 'night', 'both'
  features: string[];
  route?: string;
  departureTime?: string;
  arrivalTime?: string;
}

interface TransportationCardProps {
  option: TransportationOption;
  onSelect?: (option: TransportationOption) => void;
  className?: string;
  isSelected?: boolean;
  isLoading?: boolean;
}

export default function TransportationCard({ 
  option, 
  onSelect,
  className,
  isSelected = false,
  isLoading = false 
}: TransportationCardProps) {
  const { 
    id, 
    type, 
    name, 
    description, 
    price, 
    duration, 
    safetyScore, 
    timeOfDay, 
    features,
    route,
    departureTime,
    arrivalTime
  } = option;

  // Helper function to determine icon based on transportation type
  const getTransportIcon = () => {
    switch (type) {
      case 'taxi':
      case 'rideshare':
      case 'rental':
        return <Car className="h-5 w-5 text-blue-500" />;
      case 'bus':
        return <Bus className="h-5 w-5 text-green-500" />;
      case 'train':
      case 'subway':
        return <Train className="h-5 w-5 text-orange-500" />;
      case 'plane':
        return <Plane className="h-5 w-5 text-purple-500" />;
      case 'bike':
        return <Bike className="h-5 w-5 text-yellow-500" />;
      default:
        return <Users className="h-5 w-5 text-gray-500" />;
    }
  };

  // Helper function to get safety score color
  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  // Helper function to get day/night badges
  const getTimeOfDayBadges = () => {
    return timeOfDay.map((time, index) => {
      if (time === 'day') {
        return (
          <Badge key={index} variant="outline" className="bg-blue-50 border-blue-200 text-blue-700 text-xs">
            <Sun className="h-3 w-3 mr-1" />
            Safe during day
          </Badge>
        );
      } else if (time === 'night') {
        return (
          <Badge key={index} variant="outline" className="bg-indigo-50 border-indigo-200 text-indigo-700 text-xs">
            <Moon className="h-3 w-3 mr-1" />
            Safe at night
          </Badge>
        );
      } else {
        return (
          <Badge key={index} variant="outline" className="bg-green-50 border-green-200 text-green-700 text-xs">
            <Shield className="h-3 w-3 mr-1" />
            Safe 24/7
          </Badge>
        );
      }
    });
  };

  // Helper function to format price with dollar signs
  const getPriceIndicator = () => {
    if (price.includes('$$$')) {
      return <span className="text-gray-700 font-semibold">$$$</span>;
    } else if (price.includes('$$')) {
      return <span className="text-gray-700 font-semibold">$$</span>;
    } else {
      return <span className="text-gray-700 font-semibold">$</span>;
    }
  };

  return (
    <Card className={cn(
      "transition-all border overflow-hidden h-full flex flex-col",
      isSelected ? "border-primary/60 shadow-md" : "hover:shadow-sm",
      className
    )}>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <div className="flex items-center">
          <div className="bg-primary/10 p-2 rounded-md mr-3">
            {getTransportIcon()}
          </div>
          <div>
            <CardTitle className="text-lg flex items-center">
              {name}
              {isSelected && (
                <Badge className="ml-2 bg-primary/20 text-primary border-primary/30 text-xs">
                  Selected
                </Badge>
              )}
            </CardTitle>
            <CardDescription className="flex items-center gap-2">
              {departureTime && arrivalTime ? (
                <span>{departureTime} — {arrivalTime}</span>
              ) : (
                <span>{duration}</span>
              )}
              <span className="mx-1">•</span>
              {getPriceIndicator()}
            </CardDescription>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className={`font-bold text-lg ${getSafetyColor(safetyScore)}`}>
            {safetyScore}
          </div>
          <div className="text-xs text-gray-500">safety</div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="space-y-3">
          {route && (
            <div className="text-sm flex items-center text-gray-700">
              <MapPin className="h-4 w-4 mr-1 text-gray-400" />
              {route}
            </div>
          )}
          
          <p className="text-sm text-gray-600">
            {description}
          </p>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium">Safety rating</span>
              <span className={`text-xs font-bold ${getSafetyColor(safetyScore)}`}>
                {safetyScore}/100
              </span>
            </div>
            <Progress 
              value={safetyScore} 
              className="h-1.5" 
              indicatorClassName={safetyScore >= 80 ? 'bg-green-500' : safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'} 
            />
          </div>
          
          <div className="flex flex-wrap gap-1 mt-3">
            {getTimeOfDayBadges()}
            {features.slice(0, 2).map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
            {features.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{features.length - 2} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 flex justify-between">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm">
                <Info className="h-4 w-4 mr-1" />
                Safety Info
              </Button>
            </TooltipTrigger>
            <TooltipContent className="w-64 p-3">
              <div className="space-y-2">
                <p className="font-medium text-sm">Safety Highlights:</p>
                <ul className="text-xs space-y-1">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Shield className="h-3 w-3 mr-1 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <Button 
          size="sm"
          onClick={() => onSelect && onSelect(option)}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Loading...
            </>
          ) : isSelected ? 'Selected' : 'Select'}
        </Button>
      </CardFooter>
    </Card>
  );
}