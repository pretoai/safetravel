import React, { useEffect, useState, useRef } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  BellRing, 
  AlertTriangle, 
  AlertCircle, 
  Map, 
  MapPin,
  Navigation, 
  Cloud, 
  Shield, 
  Ambulance,
  Calendar,
  Users,
  X,
  Filter,
  Clock,
  Sparkles,
  SlidersHorizontal,
  Megaphone,
  Info
} from "lucide-react";
import { useAuth } from '@/hooks/use-auth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { motion, AnimatePresence } from 'framer-motion';

// Type definitions based on schema
interface SafetyAlert {
  id: number;
  destinationId?: number | null;
  title: string;
  content: string;
  severity: string;
  alertType: string;
  source?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  radius?: number | null;
  startTime: string;
  endTime?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AlertHistoryItem {
  id: number;
  userId: number;
  alertId: number;
  viewed: boolean;
  viewedAt?: string | null;
  sentVia: string[];
  createdAt: string;
}

interface RealTimeAlertsProps {
  destinationId?: number;
  showMap?: boolean;
  showFullDetails?: boolean;
}

export default function RealTimeAlerts({ 
  destinationId, 
  showMap = false,
  showFullDetails = false 
}: RealTimeAlertsProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [alerts, setAlerts] = useState<SafetyAlert[]>([]);
  const [filteredAlerts, setFilteredAlerts] = useState<SafetyAlert[]>([]);
  const [unviewedCount, setUnviewedCount] = useState(0);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showAlerts, setShowAlerts] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    severities: {
      critical: true,
      high: true,
      medium: true,
      low: true
    },
    types: {
      crime: true,
      weather: true,
      transportation: true,
      health: true,
      civil_unrest: true,
      natural_disaster: true
    },
    timeframe: 'all' // 'all', 'today', 'week'
  });
  const alertsEndRef = useRef<HTMLDivElement>(null);
  
  // Query for alerts based on props
  const alertsQuery = useQuery({
    queryKey: destinationId 
      ? ['/api/safety-alerts/destination', destinationId] 
      : ['/api/safety-alerts/active'],
    queryFn: () => {
      if (destinationId) {
        return apiRequest('GET', `/api/safety-alerts/destination/${destinationId}`)
          .then(res => res.json());
      }
      return apiRequest('GET', '/api/safety-alerts/active')
        .then(res => res.json());
    },
    // Run every 30 seconds to check for new alerts
    refetchInterval: 30000,
  });
  
  // Query for unviewed alerts count (when user is logged in)
  const unviewedAlertsQuery = useQuery({
    queryKey: ['/api/alert-history/unviewed'],
    queryFn: () => apiRequest('GET', '/api/alert-history/unviewed')
      .then(res => res.json()),
    enabled: !!user,
    refetchInterval: 30000,
  });
  
  // Mark alert as viewed mutation
  const markViewedMutation = useMutation({
    mutationFn: (id: number) => apiRequest('PATCH', `/api/alert-history/${id}/mark-viewed`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/alert-history/unviewed'] });
    }
  });

  // Set alerts from the query result
  useEffect(() => {
    if (alertsQuery.data) {
      setAlerts(alertsQuery.data);
    }
  }, [alertsQuery.data]);

  // Update unviewed count from query
  useEffect(() => {
    if (unviewedAlertsQuery.data) {
      setUnviewedCount(unviewedAlertsQuery.data.count || 0);
    }
  }, [unviewedAlertsQuery.data]);
  
  // Get browser geolocation if enabled
  useEffect(() => {
    if (showMap && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(newLocation);
          
          // Fetch nearby alerts
          if (newLocation) {
            fetchNearbyAlerts(newLocation.lat, newLocation.lng);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            title: "Location Access Error",
            description: "Unable to access your location. Some alert features may not work properly.",
            variant: "destructive",
          });
        }
      );
    }
  }, [showMap, toast]);

  // Function to fetch nearby alerts
  const fetchNearbyAlerts = async (lat: number, lng: number, radius: number = 5000) => {
    try {
      const response = await apiRequest('GET', `/api/safety-alerts/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
      const data = await response.json();
      setAlerts(data);
    } catch (error) {
      console.error('Error fetching nearby alerts:', error);
      toast({
        title: "Error",
        description: "Failed to fetch nearby alerts",
        variant: "destructive",
      });
    }
  };
  
  // Filter alerts based on current filters and search query
  useEffect(() => {
    let filtered = [...alerts];
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(alert => 
        alert.title.toLowerCase().includes(query) || 
        alert.content.toLowerCase().includes(query) ||
        (alert.source && alert.source.toLowerCase().includes(query))
      );
    }
    
    // Filter by severity
    if (!Object.values(filters.severities).every(Boolean)) {
      filtered = filtered.filter(alert => 
        filters.severities[alert.severity as keyof typeof filters.severities]
      );
    }
    
    // Filter by type
    if (!Object.values(filters.types).every(Boolean)) {
      filtered = filtered.filter(alert => {
        const type = alert.alertType.replace('-', '_');
        return filters.types[type as keyof typeof filters.types];
      });
    }
    
    // Filter by timeframe
    if (filters.timeframe !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const weekAgo = today - 7 * 24 * 60 * 60 * 1000;
      
      filtered = filtered.filter(alert => {
        const alertDate = new Date(alert.createdAt).getTime();
        return filters.timeframe === 'today' 
          ? alertDate >= today 
          : alertDate >= weekAgo;
      });
    }
    
    // Filter by tab
    if (activeTab !== 'all') {
      if (activeTab === 'critical') {
        filtered = filtered.filter(alert => 
          alert.severity === 'critical' || alert.severity === 'high'
        );
      } else if (activeTab === 'weather') {
        filtered = filtered.filter(alert => 
          alert.alertType === 'weather' || alert.alertType === 'natural-disaster'
        );
      } else if (activeTab === 'crime') {
        filtered = filtered.filter(alert => 
          alert.alertType === 'crime' || alert.alertType === 'civil-unrest'
        );
      } else if (activeTab === 'health') {
        filtered = filtered.filter(alert => 
          alert.alertType === 'health'
        );
      } else if (activeTab === 'transport') {
        filtered = filtered.filter(alert => 
          alert.alertType === 'transportation'
        );
      }
    }
    
    setFilteredAlerts(filtered);
  }, [alerts, searchQuery, filters, activeTab]);
  
  // Handle viewing all alerts
  const handleViewAll = () => {
    setShowAlerts(!showAlerts);
    
    // If opening the alerts panel and there are unviewed alerts, mark them as viewed
    if (!showAlerts && unviewedCount > 0 && user && unviewedAlertsQuery.data) {
      unviewedAlertsQuery.data.forEach((alert: AlertHistoryItem) => {
        markViewedMutation.mutate(alert.id);
      });
      setUnviewedCount(0);
    }
  };
  
  // Reset all filters to default
  const resetFilters = () => {
    setFilters({
      severities: {
        critical: true,
        high: true,
        medium: true,
        low: true
      },
      types: {
        crime: true,
        weather: true,
        transportation: true,
        health: true,
        civil_unrest: true,
        natural_disaster: true
      },
      timeframe: 'all'
    });
    setSearchQuery('');
  };
  
  // Get severity badge color and styling
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          component: (
            <Badge className="bg-red-500 hover:bg-red-600 animate-pulse">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Critical
            </Badge>
          ),
          bgClass: 'bg-red-50 border-red-200',
          progressClass: 'bg-red-500',
          value: 100
        };
      case 'high':
        return {
          component: <Badge className="bg-orange-500 hover:bg-orange-600">High</Badge>,
          bgClass: 'bg-orange-50 border-orange-200',
          progressClass: 'bg-orange-500',
          value: 75
        };
      case 'medium':
        return {
          component: <Badge className="bg-yellow-500 hover:bg-yellow-600">Medium</Badge>,
          bgClass: 'bg-yellow-50 border-yellow-200',
          progressClass: 'bg-yellow-500',
          value: 50
        };
      case 'low':
        return {
          component: <Badge className="bg-blue-500 hover:bg-blue-600">Low</Badge>,
          bgClass: 'bg-blue-50 border-blue-200',
          progressClass: 'bg-blue-500',
          value: 25
        };
      default:
        return {
          component: <Badge className="bg-gray-500 hover:bg-gray-600">Unknown</Badge>,
          bgClass: 'bg-gray-50 border-gray-200',
          progressClass: 'bg-gray-500',
          value: 10
        };
    }
  };
  
  // Get alert type icon and label
  const getAlertTypeInfo = (type: string) => {
    switch (type) {
      case 'crime':
        return {
          icon: <Shield className="h-4 w-4" />,
          label: 'Crime',
          color: 'text-red-600'
        };
      case 'weather':
        return {
          icon: <Cloud className="h-4 w-4" />,
          label: 'Weather',
          color: 'text-blue-600'
        };
      case 'transportation':
        return {
          icon: <Navigation className="h-4 w-4" />,
          label: 'Transportation',
          color: 'text-green-600'
        };
      case 'health':
        return {
          icon: <Ambulance className="h-4 w-4" />,
          label: 'Health',
          color: 'text-pink-600'
        };
      case 'civil_unrest':
        return {
          icon: <Users className="h-4 w-4" />,
          label: 'Civil Unrest',
          color: 'text-orange-600'
        };
      case 'natural_disaster':
        return {
          icon: <AlertCircle className="h-4 w-4" />,
          label: 'Natural Disaster',
          color: 'text-purple-600'
        };
      default:
        return {
          icon: <Info className="h-4 w-4" />,
          label: type.replace('_', ' '),
          color: 'text-gray-600'
        };
    }
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHr / 24);
    
    if (diffSec < 60) {
      return 'Just now';
    } else if (diffMin < 60) {
      return `${diffMin}m ago`;
    } else if (diffHr < 24) {
      return `${diffHr}h ago`;
    } else if (diffDays < 7) {
      return `${diffDays}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };
  
  // Calculate active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    
    // Count unchecked severity filters
    Object.values(filters.severities).forEach(value => {
      if (!value) count++;
    });
    
    // Count unchecked type filters
    Object.values(filters.types).forEach(value => {
      if (!value) count++;
    });
    
    // Count timeframe filter if not 'all'
    if (filters.timeframe !== 'all') count++;
    
    // Count search query
    if (searchQuery.trim()) count++;
    
    return count;
  };
  
  const activeFilterCount = getActiveFilterCount();
  
  // Compact alert notification for minimal display
  if (!showFullDetails) {
    return (
      <div className="relative">
        <Button 
          variant="outline" 
          size="icon" 
          className="relative" 
          onClick={() => setShowAlerts(!showAlerts)}
        >
          {unviewedCount > 0 ? (
            <>
              <BellRing className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-medium rounded-full h-4 w-4 flex items-center justify-center">
                {unviewedCount > 9 ? '9+' : unviewedCount}
              </span>
            </>
          ) : (
            <>
              <Bell className="h-5 w-5" />
            </>
          )}
        </Button>
        
        <AnimatePresence>
          {showAlerts && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-full sm:w-[400px] z-50"
            >
              <Card className="w-full">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-base flex items-center">
                      <BellRing className="h-5 w-5 mr-2 text-primary" />
                      Real-Time Safety Alerts
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setShowAlerts(false)}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  <CardDescription className="flex items-center text-xs">
                    Real-time monitoring active
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="px-3 py-2">
                    <Input 
                      placeholder="Search alerts..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <Tabs defaultValue="all" className="w-full" value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="w-full grid grid-cols-5 h-8 p-0 rounded-none">
                      <TabsTrigger value="all" className="text-xs py-1 data-[state=active]:bg-gray-100">All</TabsTrigger>
                      <TabsTrigger value="critical" className="text-xs py-1 data-[state=active]:bg-red-50">Critical</TabsTrigger>
                      <TabsTrigger value="high" className="text-xs py-1 data-[state=active]:bg-orange-50">High</TabsTrigger>
                      <TabsTrigger value="medium" className="text-xs py-1 data-[state=active]:bg-yellow-50">Medium</TabsTrigger>
                      <TabsTrigger value="low" className="text-xs py-1 data-[state=active]:bg-blue-50">Low</TabsTrigger>
                    </TabsList>
                    
                    <div className="px-3 py-2 flex items-center justify-between text-xs text-gray-500 border-b">
                      <span>{filteredAlerts.length} alert{filteredAlerts.length !== 1 ? 's' : ''}</span>
                      <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => setFilterDropdownOpen(true)}>
                        <Filter className="h-3 w-3 mr-1" />
                        Filters
                        {activeFilterCount > 0 && (
                          <span className="ml-1 w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                            {activeFilterCount}
                          </span>
                        )}
                      </Button>
                      
                      <DropdownMenu open={filterDropdownOpen} onOpenChange={setFilterDropdownOpen}>
                        <DropdownMenuTrigger asChild>
                          <span></span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-52">
                          <DropdownMenuLabel>Filter Alerts</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <ScrollArea className="h-60">
                            <div className="p-2">
                              <h4 className="font-medium text-xs mb-1">Severity</h4>
                              <div className="space-y-1 ml-1 mb-3">
                                {Object.entries(filters.severities).map(([key, value]) => (
                                  <div key={key} className="flex items-center">
                                    <Checkbox
                                      id={`severity-${key}`}
                                      checked={value}
                                      onCheckedChange={(checked) => {
                                        setFilters(prev => ({
                                          ...prev,
                                          severities: {
                                            ...prev.severities,
                                            [key]: checked === true
                                          }
                                        }));
                                      }}
                                    />
                                    <label htmlFor={`severity-${key}`} className="ml-2 text-xs">
                                      {key.charAt(0).toUpperCase() + key.slice(1)}
                                    </label>
                                  </div>
                                ))}
                              </div>
                              
                              <h4 className="font-medium text-xs mb-1">Alert Type</h4>
                              <div className="space-y-1 ml-1 mb-3">
                                {Object.entries(filters.types).map(([key, value]) => (
                                  <div key={key} className="flex items-center">
                                    <Checkbox
                                      id={`type-${key}`}
                                      checked={value}
                                      onCheckedChange={(checked) => {
                                        setFilters(prev => ({
                                          ...prev,
                                          types: {
                                            ...prev.types,
                                            [key]: checked === true
                                          }
                                        }));
                                      }}
                                    />
                                    <label htmlFor={`type-${key}`} className="ml-2 text-xs">
                                      {key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                    </label>
                                  </div>
                                ))}
                              </div>
                              
                              <h4 className="font-medium text-xs mb-1">Timeframe</h4>
                              <Select
                                value={filters.timeframe}
                                onValueChange={(value) => {
                                  setFilters(prev => ({
                                    ...prev,
                                    timeframe: value as typeof prev.timeframe
                                  }));
                                }}
                              >
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue placeholder="Select timeframe" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="all">All time</SelectItem>
                                  <SelectItem value="today">Last 24 hours</SelectItem>
                                  <SelectItem value="week">Last 7 days</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </ScrollArea>
                          <DropdownMenuSeparator />
                          <div className="p-2">
                            <Button size="sm" variant="outline" className="w-full text-xs h-8" onClick={resetFilters}>
                              Reset filters
                            </Button>
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    
                    <ScrollArea className="h-[280px]">
                      {alertsQuery.isLoading ? (
                        <div className="flex flex-col items-center justify-center py-8">
                          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mb-2"></div>
                          <p className="text-sm text-muted-foreground">Loading alerts...</p>
                        </div>
                      ) : filteredAlerts.length > 0 ? (
                        <div className="space-y-0">
                          {filteredAlerts.map((alert, index) => {
                            const severityInfo = getSeverityBadge(alert.severity);
                            const typeInfo = getAlertTypeInfo(alert.alertType);
                            
                            return (
                              <motion.div
                                key={alert.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                              >
                                <div className={`border-b p-3 ${severityInfo.bgClass} hover:bg-opacity-70 transition-colors`}>
                                  <div className="flex items-center justify-between mb-1">
                                    {severityInfo.component}
                                    <div className="flex items-center">
                                      <span className="text-xs text-gray-500 mr-1">{formatDate(alert.createdAt)}</span>
                                      <Badge variant="outline" className={`text-xs flex items-center ${typeInfo.color}`}>
                                        {typeInfo.icon}
                                      </Badge>
                                    </div>
                                  </div>
                                  <h4 className="font-medium text-sm mt-1">{alert.title}</h4>
                                  <Progress value={severityInfo.value} className={`h-1 mt-1 mb-2 ${severityInfo.progressClass}`} />
                                  <p className="text-xs text-gray-600 line-clamp-2">{alert.content}</p>
                                  
                                  {alert.source && (
                                    <div className="mt-1 text-xs text-gray-500 flex items-center">
                                      <Info className="h-3 w-3 mr-1" />
                                      Source: {alert.source}
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            );
                          })}
                          <div ref={alertsEndRef} />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                          <Megaphone className="h-12 w-12 text-gray-300 mb-2" />
                          <p className="text-muted-foreground mb-1">No alerts found</p>
                          <p className="text-xs text-gray-400">
                            {activeFilterCount > 0 
                              ? "Try changing your filters to see more alerts"
                              : "There are no active alerts at this time"}
                          </p>
                          {activeFilterCount > 0 && (
                            <Button 
                              variant="link" 
                              size="sm" 
                              className="mt-2 text-xs" 
                              onClick={resetFilters}
                            >
                              Reset all filters
                            </Button>
                          )}
                        </div>
                      )}
                    </ScrollArea>
                  </Tabs>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  
  // Full detailed alerts display
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <BellRing className="h-5 w-5 mr-2 text-primary" />
            Real-Time Safety Alerts
          </CardTitle>
          
          <div className="flex items-center gap-2">
            <Select
              value={filters.timeframe}
              onValueChange={(value) => {
                setFilters(prev => ({
                  ...prev,
                  timeframe: value as typeof prev.timeframe
                }));
              }}
            >
              <SelectTrigger className="h-8 w-[130px]">
                <Clock className="h-3.5 w-3.5 mr-1" />
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All alerts</SelectItem>
                <SelectItem value="today">Last 24 hours</SelectItem>
                <SelectItem value="week">Last 7 days</SelectItem>
              </SelectContent>
            </Select>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8">
                  <SlidersHorizontal className="h-3.5 w-3.5 mr-1" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-1 w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Filter Alerts</DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <div className="p-2">
                  <h4 className="font-medium text-xs mb-1">Severity</h4>
                  <div className="grid grid-cols-2 gap-1 ml-1 mb-3">
                    {Object.entries(filters.severities).map(([key, value]) => (
                      <div key={key} className="flex items-center">
                        <Checkbox
                          id={`full-severity-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => {
                            setFilters(prev => ({
                              ...prev,
                              severities: {
                                ...prev.severities,
                                [key]: checked === true
                              }
                            }));
                          }}
                        />
                        <label htmlFor={`full-severity-${key}`} className="ml-2 text-xs">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </label>
                      </div>
                    ))}
                  </div>
                  
                  <h4 className="font-medium text-xs mb-1">Alert Type</h4>
                  <div className="grid grid-cols-2 gap-1 ml-1 mb-3">
                    {Object.entries(filters.types).map(([key, value]) => (
                      <div key={key} className="flex items-center">
                        <Checkbox
                          id={`full-type-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => {
                            setFilters(prev => ({
                              ...prev,
                              types: {
                                ...prev.types,
                                [key]: checked === true
                              }
                            }));
                          }}
                        />
                        <label htmlFor={`full-type-${key}`} className="ml-2 text-xs">
                          {key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <DropdownMenuSeparator />
                <div className="p-2">
                  <Button size="sm" variant="outline" className="w-full text-xs h-8" onClick={resetFilters}>
                    Reset filters
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <CardDescription className="mt-1">
          {destinationId 
            ? "Safety alerts for this destination" 
            : "Active safety alerts in your areas of interest"}
          {filteredAlerts.length > 0 && (
            <span className="font-medium ml-1">
              ({filteredAlerts.length} alert{filteredAlerts.length !== 1 ? 's' : ''})
            </span>
          )}
        </CardDescription>
        
        <div className="mt-2">
          <Input 
            placeholder="Search alerts by title, content or source..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9"
          />
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="all" className="w-full" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-5 mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="critical" className="text-red-600 hover:text-red-800">Critical</TabsTrigger>
            <TabsTrigger value="high" className="text-orange-600 hover:text-orange-800">High</TabsTrigger>
            <TabsTrigger value="medium" className="text-yellow-600 hover:text-yellow-800">Medium</TabsTrigger>
            <TabsTrigger value="low" className="text-blue-600 hover:text-blue-800">Low</TabsTrigger>
          </TabsList>
          
          {alertsQuery.isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mb-4"></div>
              <p className="text-muted-foreground">Loading safety alerts...</p>
            </div>
          ) : filteredAlerts.length > 0 ? (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredAlerts.map((alert, index) => {
                  const severityInfo = getSeverityBadge(alert.severity);
                  const typeInfo = getAlertTypeInfo(alert.alertType);
                  
                  return (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Card className={`shadow-sm border ${severityInfo.bgClass}`}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {severityInfo.component}
                              <Badge variant="outline" className={`flex items-center gap-1 ${typeInfo.color}`}>
                                {typeInfo.icon}
                                {typeInfo.label}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDate(alert.createdAt)}
                              </Badge>
                              {alert.isActive ? (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                              ) : (
                                <Badge variant="secondary" className="bg-gray-100 text-gray-800">Archived</Badge>
                              )}
                            </div>
                          </div>
                          <CardTitle className="text-lg mt-2">{alert.title}</CardTitle>
                          <Progress value={severityInfo.value} className={`h-1.5 mt-2 ${severityInfo.progressClass}`} />
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm">{alert.content}</p>
                          
                          {alert.source && (
                            <div className="mt-3 text-sm text-muted-foreground flex items-center">
                              <Info className="h-4 w-4 mr-1" />
                              Source: {alert.source}
                            </div>
                          )}
                        </CardContent>
                        {showMap && alert.latitude && alert.longitude && (
                          <CardFooter className="pt-0 pb-3">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                              onClick={() => {
                                // In a real app, this would show the alert on the map or navigate to it
                                const url = `https://www.google.com/maps/search/?api=1&query=${alert.latitude},${alert.longitude}`;
                                window.open(url, '_blank');
                              }}
                            >
                              <MapPin className="h-4 w-4 mr-2" />
                              View location on map
                            </Button>
                          </CardFooter>
                        )}
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={alertsEndRef} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <Megaphone className="h-16 w-16 text-gray-200 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-1">No alerts found</h3>
              <p className="text-muted-foreground max-w-md">
                {activeFilterCount > 0 
                  ? "No alerts match your current filters. Try adjusting your search criteria to see more alerts."
                  : `There are no active safety alerts for this ${destinationId ? 'destination' : 'area'} at this time.`}
              </p>
              {activeFilterCount > 0 && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-4" 
                  onClick={resetFilters}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Reset all filters
                </Button>
              )}
            </div>
          )}
        </Tabs>
      </CardContent>
    </Card>
  );
}