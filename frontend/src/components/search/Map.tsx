import React, { useState, useRef, useEffect } from 'react';
import { Destination } from '@/lib/types';
import { getSafetyColor, getSafetyText, SAFETY_INDICATORS } from '@/lib/constants';
import { 
  Map as MapIcon, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  ChevronDown, 
  AlertCircle, 
  Compass 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MapProps {
  destinations: Destination[];
  selectedDestination: Destination | null;
  onSelectDestination: (destination: Destination) => void;
}

// Enhanced interactive map component with neighborhood-level safety visualization
const Map: React.FC<MapProps> = ({ destinations, selectedDestination, onSelectDestination }) => {
  const [zoom, setZoom] = useState(1);
  const [activeLayer, setActiveLayer] = useState('overall'); // 'overall', 'walkability', 'harassment', etc.
  const [showNeighborhoods, setShowNeighborhoods] = useState(true);
  const [hoveredNeighborhood, setHoveredNeighborhood] = useState<{name: string, safety: number} | null>(null);
  
  // Map zoom functionality
  const handleZoomIn = () => {
    if (zoom < 1.5) setZoom(zoom + 0.25);
  };
  
  const handleZoomOut = () => {
    if (zoom > 0.75) setZoom(zoom - 0.25);
  };
  
  // Get color based on safety score and layer type
  const getLayerColor = (score: number, opacity: number = 1) => {
    const baseColor = getSafetyColor(score);
    const colors = {
      'success': `rgba(0, 200, 83, ${opacity})`,
      'warning': `rgba(255, 152, 0, ${opacity})`,
      'danger': `rgba(244, 67, 54, ${opacity})`
    };
    return colors[baseColor as keyof typeof colors] || colors.warning;
  };
  
  // Generate SVG polygon points for neighborhood overlay
  const generatePolygonPoints = (index: number, totalCount: number, safety: number) => {
    // Create an irregular polygon shape based on index and safety
    // This is a simplified version - in a real app you'd use GeoJSON data
    const baseSize = 80 + (safety / 10);
    const irregularity = 20 - (safety / 10);
    const angle = (index / totalCount) * Math.PI * 2;
    const centerX = 150 + (Math.cos(angle) * 120);
    const centerY = 150 + (Math.sin(angle) * 120);
    
    const points = [];
    const corners = 6; // Hexagonal shapes for neighborhoods
    
    for (let i = 0; i < corners; i++) {
      const cornerAngle = (i / corners) * Math.PI * 2;
      const randomVariance = Math.random() * irregularity;
      const distance = baseSize + randomVariance;
      const x = centerX + Math.cos(cornerAngle) * distance;
      const y = centerY + Math.sin(cornerAngle) * distance;
      points.push(`${x},${y}`);
    }
    
    return points.join(' ');
  };
  
  return (
    <div className="h-96 rounded-lg relative overflow-hidden bg-gray-100 border">
      <div className="absolute inset-0 flex items-center justify-center">
        {selectedDestination ? (
          <div className="relative w-full h-full" style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.3s ease-out' }}>
            {/* Base map image */}
            <img 
              src={selectedDestination.image}
              alt={`Map of ${selectedDestination.name}`}
              className="w-full h-full object-cover opacity-70"
            />
            
            {/* Semi-transparent overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-5"></div>
            
            {/* Safety overlay - SVG layer with neighborhood polygons */}
            {showNeighborhoods && (
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="blur-filter" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
                  </filter>
                </defs>
                
                {/* Neighborhood polygons */}
                {selectedDestination.neighborhoods.map((neighborhood, index) => {
                  const score = activeLayer === 'overall' 
                    ? neighborhood.safety 
                    : (selectedDestination[activeLayer as keyof Destination] as number || 70);
                  
                  return (
                    <polygon 
                      key={index}
                      points={generatePolygonPoints(index, selectedDestination.neighborhoods.length, score)}
                      fill={getLayerColor(score, 0.6)}
                      strokeWidth="2"
                      stroke={getLayerColor(score, 0.8)}
                      filter="url(#blur-filter)"
                      className="cursor-pointer transition-all duration-300 hover:stroke-[3px]"
                      onMouseEnter={() => setHoveredNeighborhood(neighborhood)}
                      onMouseLeave={() => setHoveredNeighborhood(null)}
                    />
                  );
                })}
              </svg>
            )}
            
            {/* Points of interest markers */}
            <div className="absolute top-1/3 left-1/4 bg-white text-primary rounded-full p-2 shadow-md transform transition-transform hover:scale-110">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="h-5 w-5 flex items-center justify-center">
                    <i className="fas fa-bed"></i>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Safe Accommodation Area</p>
                </TooltipContent>
              </Tooltip>
            </div>
            
            <div className="absolute top-1/2 left-1/3 bg-white text-primary rounded-full p-2 shadow-md transform transition-transform hover:scale-110">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="h-5 w-5 flex items-center justify-center">
                    <i className="fas fa-utensils"></i>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Restaurant District</p>
                </TooltipContent>
              </Tooltip>
            </div>
            
            <div className="absolute bottom-1/3 right-1/4 bg-white text-primary rounded-full p-2 shadow-md transform transition-transform hover:scale-110">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="h-5 w-5 flex items-center justify-center">
                    <i className="fas fa-subway"></i>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Public Transport Hub</p>
                </TooltipContent>
              </Tooltip>
            </div>
            
            {/* Neighborhood info tooltip */}
            {hoveredNeighborhood && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-3 shadow-md z-20 min-w-48">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`h-3 w-3 rounded-full bg-${getSafetyColor(hoveredNeighborhood.safety)}`}></div>
                  <h4 className="font-semibold">{hoveredNeighborhood.name}</h4>
                </div>
                <div className="text-sm">
                  <p>Safety Score: <span className="font-medium">{hoveredNeighborhood.safety}/100</span></p>
                  <p>Safety Level: <span className="font-medium">{getSafetyText(hoveredNeighborhood.safety)}</span></p>
                </div>
              </div>
            )}
            
            {/* Destination info card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg p-3 shadow-md">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-heading font-semibold">{selectedDestination.name}, {selectedDestination.country}</h3>
                <Badge className={`bg-${getSafetyColor(selectedDestination.safetyScore)}`}>
                  {selectedDestination.safetyScore}/100
                </Badge>
              </div>
              <p className="text-sm text-gray-500 truncate">{selectedDestination.description.slice(0, 90)}...</p>
            </div>
          </div>
        ) : (
          <div className="text-gray-400 text-center">
            <MapIcon className="h-12 w-12 mb-2 mx-auto" />
            <p>Select a destination to view on map</p>
          </div>
        )}
      </div>
      
      {/* Map controls */}
      <div className="absolute top-3 right-3 flex flex-col space-y-2">
        <Button variant="secondary" size="icon" onClick={handleZoomIn} className="h-8 w-8 bg-white shadow-md hover:bg-gray-100 text-gray-700">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button variant="secondary" size="icon" onClick={handleZoomOut} className="h-8 w-8 bg-white shadow-md hover:bg-gray-100 text-gray-700">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="icon" className="h-8 w-8 bg-white shadow-md hover:bg-gray-100 text-gray-700">
              <Layers className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-52 p-3">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Safety Layers</h4>
              <Select value={activeLayer} onValueChange={setActiveLayer}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select layer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="overall">Overall Safety</SelectItem>
                    <SelectItem value="walkability">Walkability</SelectItem>
                    <SelectItem value="publicTransport">Public Transport</SelectItem>
                    <SelectItem value="harassmentLevel">Harassment Level</SelectItem>
                    <SelectItem value="pettyCrime">Petty Crime</SelectItem>
                    <SelectItem value="medicalAccess">Medical Access</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm">Neighborhood Overlay</span>
                <div 
                  className={`relative w-10 h-5 transition-colors duration-200 ease-in-out rounded-full ${showNeighborhoods ? 'bg-primary' : 'bg-gray-200'}`}
                  onClick={() => setShowNeighborhoods(!showNeighborhoods)}
                >
                  <div 
                    className={`absolute left-0.5 top-0.5 w-4 h-4 transition-transform duration-200 ease-in-out transform bg-white rounded-full ${showNeighborhoods ? 'translate-x-5' : ''}`}
                  />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      
      {/* Destination selector */}
      <div className="absolute top-3 left-3 z-10">
        <Select
          value={selectedDestination?.id?.toString() || ''}
          onValueChange={(value) => {
            const destId = parseInt(value);
            const selected = destinations.find(d => d.id === destId);
            if (selected) onSelectDestination(selected);
          }}
        >
          <SelectTrigger className="w-60 bg-white shadow-md border-0">
            <SelectValue placeholder="Select a destination" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Destinations</SelectLabel>
              {destinations.map(destination => (
                <SelectItem key={destination.id} value={destination.id.toString()}>
                  <div className="flex items-center">
                    <span>{destination.name}, {destination.country}</span>
                    <Badge className={`ml-2 bg-${getSafetyColor(destination.safetyScore)}`} variant="secondary">
                      {destination.safetyScore}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      
      {/* Map legend */}
      {selectedDestination && (
        <div className="absolute bottom-3 right-3 bg-white rounded-lg shadow-md p-2 text-xs">
          <div className="font-medium mb-1">Safety Legend</div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-success"></div>
            <span>High (80+)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-warning"></div>
            <span>Medium (60-79)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-danger"></div>
            <span>Low (&lt;60)</span>
          </div>
        </div>
      )}
      
      {/* Active layer indicator */}
      {selectedDestination && activeLayer !== 'overall' && (
        <div className="absolute bottom-24 right-3 bg-white/90 rounded-lg shadow-md px-2 py-1 text-xs flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          <span>Showing: {SAFETY_INDICATORS.find(i => i.key === activeLayer)?.label || 'Overall Safety'}</span>
        </div>
      )}
    </div>
  );
};

export default Map;
