import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Destination } from '@/lib/types';
import { 
  Sun, Moon, MapPin, Shield, AlertTriangle, Clock, 
  Users, Heart, CheckCircle2, XCircle, Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NeighborhoodSafety {
  name: string;
  safetyScoreDay: number;
  safetyScoreNight: number;
  tips: string[];
  activities: {
    name: string;
    safe: 'day' | 'night' | 'both' | 'none';
  }[];
}

interface DayNightSafetyViewProps {
  destination: Destination;
  neighborhoodSafety?: NeighborhoodSafety[];
  className?: string;
}

export default function DayNightSafetyView({ 
  destination, 
  neighborhoodSafety,
  className 
}: DayNightSafetyViewProps) {
  const [timeValue, setTimeValue] = useState(12); // 12 noon by default
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  
  // If neighborhoodSafety is not provided, generate one from destination.neighborhoods
  const safetyData = neighborhoodSafety || destination.neighborhoods.map(n => ({
    name: n.name,
    safetyScoreDay: n.safety,
    safetyScoreNight: Math.max(n.safety - 15, 40), // Night is typically less safe
    tips: [
      'Stay in well-lit areas',
      'Use official transportation',
      'Travel in groups when possible'
    ],
    activities: [
      { name: 'Shopping', safe: 'both' },
      { name: 'Dining', safe: 'both' },
      { name: 'Nightlife', safe: n.safety > 70 ? 'both' : 'none' },
      { name: 'Sightseeing', safe: 'day' }
    ]
  }));
  
  // Determine if current time is day or night
  const isNight = timeValue < 6 || timeValue >= 18;
  
  // Get safety color based on score
  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  // Get text color based on safety score
  const getSafetyTextColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  // Format time for display
  const formatTime = (hour: number) => {
    if (hour === 0 || hour === 24) return '12 AM';
    if (hour === 12) return '12 PM';
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  };
  
  // Get class name for map area based on safety score
  const getMapAreaClass = (neighborhood: NeighborhoodSafety) => {
    const score = isNight ? neighborhood.safetyScoreNight : neighborhood.safetyScoreDay;
    let baseClasses = 'cursor-pointer transition-colors border border-white/40 hover:border-white';
    
    if (neighborhood.name === selectedNeighborhood) {
      baseClasses += ' border-2 border-white ring-2 ring-primary';
    }
    
    if (score >= 80) return `${baseClasses} bg-green-500/80`;
    if (score >= 60) return `${baseClasses} bg-yellow-500/80`;
    return `${baseClasses} bg-red-500/80`;
  };
  
  // Get safety activity icon
  const getSafetyActivityIcon = (safe: 'day' | 'night' | 'both' | 'none') => {
    switch (safe) {
      case 'both':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'day':
        return isNight ? <XCircle className="h-4 w-4 text-red-500" /> : <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'night':
        return isNight ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-red-500" />;
      case 'none':
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };
  
  return (
    <div className={className}>
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Safety Changes: Day vs. Night</CardTitle>
              <CardDescription>
                Explore how safety varies across {destination.name} throughout the day
              </CardDescription>
            </div>
            
            <ToggleGroup type="single" value={viewMode} onValueChange={(value) => value && setViewMode(value as 'map' | 'list')}>
              <ToggleGroupItem value="map">Map</ToggleGroupItem>
              <ToggleGroupItem value="list">List</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <Label className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Time of Day: {formatTime(timeValue)}
              </Label>
              <Badge className={isNight ? 'bg-indigo-500' : 'bg-blue-500'}>
                {isNight ? <Moon className="h-3 w-3 mr-1" /> : <Sun className="h-3 w-3 mr-1" />}
                {isNight ? 'Night' : 'Day'}
              </Badge>
            </div>
            
            <div className="relative">
              <Slider
                defaultValue={[12]}
                min={0}
                max={24}
                step={1}
                value={[timeValue]}
                onValueChange={(value) => setTimeValue(value[0])}
                className="my-6"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <div>12 AM</div>
                <div>6 AM</div>
                <div>12 PM</div>
                <div>6 PM</div>
                <div>12 AM</div>
              </div>
            </div>
          </div>
          
          {viewMode === 'map' ? (
            <div className="space-y-4">
              <div 
                className={cn(
                  "relative bg-gray-900 rounded-lg overflow-hidden w-full h-64 p-2",
                  isNight ? "bg-[url('https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2532')] bg-cover bg-center" : 
                    "bg-[url('https://images.unsplash.com/photo-1506159930784-f813e120cccc?q=80&w=2670')] bg-cover bg-center"
                )}
              >
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b ${isNight ? 'from-black/30 to-black/70' : 'from-transparent to-black/30'}`}></div>
                
                {/* Neighborhood safety map */}
                <div className="relative h-full z-10 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-2 w-5/6 h-5/6">
                    {safetyData.map((neighborhood, index) => (
                      <div 
                        key={index}
                        className={getMapAreaClass(neighborhood)}
                        onClick={() => setSelectedNeighborhood(
                          selectedNeighborhood === neighborhood.name ? null : neighborhood.name
                        )}
                      >
                        <div className="flex flex-col items-center justify-center h-full text-white text-center p-2">
                          <div className="font-medium">{neighborhood.name}</div>
                          <div className="text-xs opacity-90">
                            {isNight ? neighborhood.safetyScoreNight : neighborhood.safetyScoreDay}/100
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Selected neighborhood details */}
              {selectedNeighborhood && (
                <div className="bg-gray-50 rounded-lg p-4 border">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-primary" />
                      <h3 className="font-medium">
                        {selectedNeighborhood}
                      </h3>
                    </div>
                    
                    <Badge className={getSafetyColor(
                      safetyData.find(n => n.name === selectedNeighborhood)!
                        [isNight ? 'safetyScoreNight' : 'safetyScoreDay']
                    )}>
                      <Shield className="h-3 w-3 mr-1" />
                      {safetyData.find(n => n.name === selectedNeighborhood)!
                        [isNight ? 'safetyScoreNight' : 'safetyScoreDay']}
                    </Badge>
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-sm font-medium mb-1">Safety Tips</div>
                    <ul className="text-xs space-y-1">
                      {safetyData.find(n => n.name === selectedNeighborhood)?.tips.map((tip, i) => (
                        <li key={i} className="flex items-center">
                          <Shield className="h-3 w-3 mr-1 text-primary" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium mb-1">Activities</div>
                    <div className="grid grid-cols-2 gap-2">
                      {safetyData.find(n => n.name === selectedNeighborhood)?.activities.map((activity, i) => (
                        <div key={i} className="flex items-center justify-between text-xs bg-white p-2 rounded border">
                          <span>{activity.name}</span>
                          {getSafetyActivityIcon(activity.safe)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {safetyData.map((neighborhood, index) => {
                const score = isNight ? neighborhood.safetyScoreNight : neighborhood.safetyScoreDay;
                return (
                  <div 
                    key={index} 
                    className={`p-3 rounded-md border ${
                      score >= 80 ? 'border-green-200 bg-green-50' : 
                      score >= 60 ? 'border-yellow-200 bg-yellow-50' : 
                      'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium flex items-center">
                        <MapPin className={`h-4 w-4 mr-1 ${getSafetyTextColor(score)}`} />
                        {neighborhood.name}
                      </h3>
                      <Badge className={getSafetyColor(score)}>
                        {score}/100
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="flex flex-wrap gap-1 text-xs">
                        {neighborhood.activities.map((activity, i) => {
                          const isActivitySafe = 
                            activity.safe === 'both' || 
                            (isNight && activity.safe === 'night') || 
                            (!isNight && activity.safe === 'day');
                          
                          return (
                            <Badge 
                              key={i} 
                              variant={isActivitySafe ? "outline" : "secondary"}
                              className={cn(
                                "text-xs",
                                isActivitySafe ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                              )}
                            >
                              {activity.name}
                              {isActivitySafe ? (
                                <CheckCircle2 className="h-3 w-3 ml-1 text-green-500" />
                              ) : (
                                <XCircle className="h-3 w-3 ml-1 text-red-500" />
                              )}
                            </Badge>
                          );
                        })}
                      </div>
                      
                      <div className="text-xs text-gray-600">
                        <AlertTriangle className="h-3 w-3 inline mr-1" />
                        {score < 60 ? 'Exercise extreme caution' : 
                         score < 80 ? 'Be alert and aware of surroundings' :
                         'Generally safe, normal precautions'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="bg-gray-50 border-t px-6 py-3">
          <div className="flex justify-between items-center w-full">
            <div className="text-xs text-gray-500 flex items-center">
              <Info className="h-3 w-3 mr-1" />
              Safety scores are based on community reports and official data
            </div>
            
            <Button size="sm" variant="outline">
              <Heart className="h-4 w-4 mr-2" />
              Save to Trip
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}