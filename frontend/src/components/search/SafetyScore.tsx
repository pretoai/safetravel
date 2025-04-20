import React, { useState } from 'react';
import { Destination } from '@/lib/types';
import { getSafetyColor, getSafetyText, SAFETY_INDICATORS } from '@/lib/constants';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  AlertTriangle, 
  Umbrella, 
  Star, 
  Info, 
  Users,
  CircleAlert,
  Clock
} from 'lucide-react';

// Safety score gauge visualization
const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
  const color = getSafetyColor(score);
  
  // Dynamic styles based on safety color
  const fillColor = 
    color === 'success' ? 'from-green-400 to-green-500' : 
    color === 'warning' ? 'from-yellow-400 to-yellow-500' : 
    'from-red-400 to-red-500';
    
  const textColor = 
    color === 'success' ? 'text-green-500' : 
    color === 'warning' ? 'text-yellow-500' : 
    'text-red-500';
  
  // Calculate angle for the needle
  const angle = (score / 100) * 180;
  
  // Calculate clip path percentage for the colored arc
  const clipPercent = 100 - (score * 0.8);
  
  return (
    <div className="relative w-36 h-20 mx-auto mb-2">
      {/* Background arc (gray) */}
      <div className="absolute w-full h-full rounded-t-full overflow-hidden bg-gray-200"></div>
      
      {/* Colored arc - dynamically sized based on score */}
      <div 
        className={`absolute w-full h-full rounded-t-full overflow-hidden bg-gradient-to-r ${fillColor}`}
        style={{ 
          clipPath: `polygon(50% 100%, 0 100%, 0 ${clipPercent}%, 50% 0%, 100% ${clipPercent}%, 100% 100%, 50% 100%)`
        }}
      ></div>
      
      {/* Gauge needle */}
      <div 
        className="absolute bottom-0 left-1/2 w-1 h-14 bg-gray-400" 
        style={{ 
          transformOrigin: 'bottom center',
          transform: `translateX(-50%) rotate(${angle - 90}deg)`
        }}
      >
        <div className={`w-3 h-3 rounded-full ${textColor} absolute -top-1 -left-1`}></div>
      </div>
      
      {/* Score display */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-4 text-2xl font-bold">
        <span className={textColor}>{score}</span>
      </div>
    </div>
  );
};

// Day/night safety comparison component
const DayNightComparison: React.FC<{ dayScore: number, nightScore: number }> = ({ dayScore, nightScore }) => {
  return (
    <div className="space-y-2 mt-4 mb-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-100 p-1.5 rounded-full">
            <i className="fas fa-sun text-yellow-500"></i>
          </div>
          <span className="text-sm font-medium">Daytime Safety</span>
        </div>
        <span className="text-sm font-bold">{dayScore}/100</span>
      </div>
      <Progress value={dayScore} className="h-2" />
      
      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-100 p-1.5 rounded-full">
            <i className="fas fa-moon text-indigo-500"></i>
          </div>
          <span className="text-sm font-medium">Nighttime Safety</span>
        </div>
        <span className="text-sm font-bold">{nightScore}/100</span>
      </div>
      <Progress value={nightScore} className="h-2" />
    </div>
  );
};

interface SafetyScoreProps {
  destination: Destination;
}

const SafetyScore: React.FC<SafetyScoreProps> = ({ destination }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const safetyColor = getSafetyColor(destination.safetyScore);
  
  // Calculate derived metrics
  // Note: In a real app, these would come from the backend
  const dayScore = Math.min(destination.safetyScore + 8, 100);
  const nightScore = Math.max(destination.safetyScore - 12, 0);
  const soloTravelerScore = destination.harassmentLevel > 70 ? 
    destination.safetyScore + 3 : destination.safetyScore - 7;
  
  return (
    <Card className="shadow-sm mb-4">
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <CardTitle className="font-heading text-lg">Safety Score</CardTitle>
          <Badge className={`bg-${safetyColor}`}>{getSafetyText(destination.safetyScore)}</Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="comparison">Compare</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <div className="text-center mb-3">
              <ScoreGauge score={destination.safetyScore} />
              <div className="text-sm text-gray-600 mt-2">
                <span className="font-medium">{destination.name}'s</span> safety score is considered{' '}
                <span className={`font-medium text-${safetyColor}`}>{getSafetyText(destination.safetyScore)}</span>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-2 leading-relaxed">
              {destination.description}
            </p>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 bg-primary/5 p-2 rounded-md">
                <Shield className="h-5 w-5 text-primary" />
                <div className="text-xs">
                  <p className="font-medium">Personal Safety</p>
                  <p className="text-gray-600">
                    {destination.safetyScore >= 80 ? 'Excellent' : 
                     destination.safetyScore >= 60 ? 'Good' : 'Exercise Caution'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-primary/5 p-2 rounded-md">
                <Clock className="h-5 w-5 text-primary" />
                <div className="text-xs">
                  <p className="font-medium">Night Safety</p>
                  <p className="text-gray-600">
                    {nightScore >= 80 ? 'Excellent' : 
                     nightScore >= 60 ? 'Good' : 'Exercise Caution'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-primary/5 p-2 rounded-md">
                <Users className="h-5 w-5 text-primary" />
                <div className="text-xs">
                  <p className="font-medium">Solo Travel</p>
                  <p className="text-gray-600">
                    {soloTravelerScore >= 80 ? 'Highly Recommended' : 
                     soloTravelerScore >= 60 ? 'Recommended' : 'Take Precautions'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-primary/5 p-2 rounded-md">
                <AlertTriangle className="h-5 w-5 text-primary" />
                <div className="text-xs">
                  <p className="font-medium">Health & Medical</p>
                  <p className="text-gray-600">
                    {destination.medicalAccess >= 80 ? 'Excellent Access' : 
                     destination.medicalAccess >= 60 ? 'Good Access' : 'Limited Access'}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="metrics" className="space-y-2">
            {SAFETY_INDICATORS.map((indicator) => {
              const score = destination[indicator.key as keyof Destination] as number;
              const color = getSafetyColor(score);
              
              return (
                <div key={indicator.key} className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center">
                      <i className={`fas ${indicator.icon} text-${color} mr-2`}></i>
                      <span className="text-sm font-semibold">{indicator.label}</span>
                    </div>
                    <Badge className={`bg-${color}`}>{score}/100</Badge>
                  </div>
                  <Progress value={score} className="h-2.5" />
                  <p className="mt-1 text-xs text-gray-500 leading-normal">
                    {indicator.key === 'walkability' && score >= 80 && 'Very walkable with well-lit streets and pedestrian-friendly paths.'}
                    {indicator.key === 'walkability' && score >= 60 && score < 80 && 'Moderately walkable with some areas requiring caution.'}
                    {indicator.key === 'walkability' && score < 60 && 'Limited walkability, ride-sharing or taxis recommended for safety.'}
                    
                    {indicator.key === 'publicTransport' && score >= 80 && 'Extensive, reliable public transportation with good security measures.'}
                    {indicator.key === 'publicTransport' && score >= 60 && score < 80 && 'Adequate public transport with varying reliability and safety.'}
                    {indicator.key === 'publicTransport' && score < 60 && 'Limited or less secure public transportation options available.'}
                    
                    {indicator.key === 'harassmentLevel' && score >= 80 && 'Very low incidence of street harassment reported by travelers.'}
                    {indicator.key === 'harassmentLevel' && score >= 60 && score < 80 && 'Moderate street harassment, especially in crowded tourist areas.'}
                    {indicator.key === 'harassmentLevel' && score < 60 && 'Higher levels of harassment reported, extra vigilance advised.'}
                    
                    {indicator.key === 'pettyCrime' && score >= 80 && 'Low risk of petty crime such as pickpocketing or scams.'}
                    {indicator.key === 'pettyCrime' && score >= 60 && score < 80 && 'Moderate risk - watch for pickpocketing in tourist areas.'}
                    {indicator.key === 'pettyCrime' && score < 60 && 'Higher risk of petty theft, secure valuables carefully.'}
                    
                    {indicator.key === 'medicalAccess' && score >= 80 && 'Excellent medical facilities with international standards available 24/7.'}
                    {indicator.key === 'medicalAccess' && score >= 60 && score < 80 && 'Good medical services with English-speaking staff in main areas.'}
                    {indicator.key === 'medicalAccess' && score < 60 && 'Limited medical facilities, comprehensive travel insurance advised.'}
                  </p>
                </div>
              );
            })}
          </TabsContent>
          
          <TabsContent value="comparison" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium flex items-center mb-2">
                <Clock className="h-4 w-4 mr-1" />
                Day vs Night Safety
              </h3>
              <DayNightComparison dayScore={dayScore} nightScore={nightScore} />
              <p className="text-xs text-gray-500 mt-1">
                {nightScore < 60 ? 
                  "Exercise extra caution after dark in this location." :
                  nightScore < 80 ?
                  "Use common sense precautions when traveling at night." :
                  "Night travel is generally considered safe in this area."}
              </p>
            </div>
            
            <div className="pt-4 space-y-2">
              <h3 className="text-sm font-medium flex items-center mb-2">
                <Users className="h-4 w-4 mr-1" />
                Neighborhood Comparison
              </h3>
              
              <div className="space-y-2.5">
                {destination.neighborhoods.map((neighborhood, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">{neighborhood.name}</span>
                      <Badge className={`bg-${getSafetyColor(neighborhood.safety)}`}>
                        {neighborhood.safety}/100
                      </Badge>
                    </div>
                    <Progress value={neighborhood.safety} className="h-2" />
                  </div>
                ))}
              </div>
              
              <div className="bg-primary/5 p-2 rounded-md mt-2 text-xs">
                <p className="flex items-start">
                  <Info className="h-4 w-4 mr-1 mt-0.5 text-primary" />
                  <span>
                    {destination.neighborhoods.some(n => n.safety < 60) ?
                      "Some neighborhoods require extra caution - see the map for details." :
                      "All neighborhoods have acceptable safety ratings for travelers."}
                  </span>
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SafetyScore;
