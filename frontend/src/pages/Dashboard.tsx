import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { 
  MapPin, 
  Shield, 
  ThumbsUp, 
  ThumbsDown,
  Home,
  User,
  Building,
  Car,
  Moon,
  AlertTriangle,
  Eye,
  Info,
  BookMarked,
  Bell,
  Plus,
  Activity,
  ShieldCheck,
  Users,
  AlertCircle,
  MessageSquare,
  TrendingUp,
  Clock,
  Star,
  // Renamed Map to MapIcon to avoid conflict with JavaScript built-in Map
  Map as MapIcon 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  SafetyTip,
  // NeighborhoodReport
} from '@shared/schema';

// Import our enhanced components


const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedDestinationId, setSelectedDestinationId] = useState<number>(1); // Default to Paris (ID: 1)
  const [showSafetyRatingModal, setShowSafetyRatingModal] = useState(false);
  const [showSafetyTipModal, setShowSafetyTipModal] = useState(false);
  const [showNeighborhoodModal, setShowNeighborhoodModal] = useState(false);

  // Define types for API responses
  interface Destination {
    id: number;
    name: string;
    country: string;
    description?: string;
    imageUrl?: string;
  }

  interface SafetyRatingAverage {
    overallSafety: number;
    walkability?: number;
    publicTransport?: number;
    nightSafety?: number;
    harassmentRisk?: number;
    visibilityToAuthorities?: number;
    totalRatings: number;
  }

  // Fetch featured destinations for dropdown
  const { data: destinations, isLoading: isLoadingDestinations } = useQuery<Destination[]>({
    queryKey: ['/api/destinations/featured'],
  });

  // Fetch safety ratings
  const { data: safetyRatings, isLoading: isLoadingSafetyRatings } = useQuery<SafetyRatingAverage>({
    queryKey: ['/api/safety/ratings', selectedDestinationId],
    queryFn: async () => {
      const response = await fetch(`/api/safety/ratings/average/${selectedDestinationId}`);
      if (!response.ok) throw new Error('Failed to fetch safety ratings');
      return response.json();
    },
    enabled: !!selectedDestinationId,
  });

  // Fetch top safety tips
  const { data: safetyTips, isLoading: isLoadingSafetyTips } = useQuery<SafetyTip[]>({
    queryKey: ['/api/safety/tips', selectedDestinationId],
    queryFn: async () => {
      const response = await fetch(`/api/safety/tips/top/${selectedDestinationId}`);
      if (!response.ok) throw new Error('Failed to fetch safety tips');
      return response.json();
    },
    enabled: !!selectedDestinationId,
  });

  // Fetch neighborhood reports
  const { data: neighborhoods, isLoading: isLoadingNeighborhoods } = useQuery<NeighborhoodReport[]>({
    queryKey: ['/api/safety/neighborhoods', selectedDestinationId],
    queryFn: async () => {
      const response = await fetch(`/api/safety/neighborhoods?destinationId=${selectedDestinationId}`);
      if (!response.ok) throw new Error('Failed to fetch neighborhood reports');
      return response.json();
    },
    enabled: !!selectedDestinationId,
  });

  // Fetch average neighborhood safety scores
  const { data: neighborhoodScores, isLoading: isLoadingNeighborhoodScores } = useQuery<Array<{
    neighborhoodName: string;
    averageSafetyScore: number;
    reportCount: number;
  }>>({
    queryKey: ['/api/safety/neighborhoods/average', selectedDestinationId],
    queryFn: async () => {
      const response = await fetch(`/api/safety/neighborhoods/average/${selectedDestinationId}`);
      if (!response.ok) throw new Error('Failed to fetch neighborhood scores');
      return response.json();
    },
    enabled: !!selectedDestinationId,
  });

  const handleAddSafetyRating = () => {
    setShowSafetyRatingModal(true);
  };

  const handleAddSafetyTip = () => {
    setShowSafetyTipModal(true);
  };

  const handleAddNeighborhoodReport = () => {
    setShowNeighborhoodModal(true);
  };

  // Handle safety tip voting (simplified for now)
  const handleVote = (tipId: number, isUpvote: boolean) => {
    toast({
      title: 'Thank you for your vote!',
      description: `Your ${isUpvote ? 'upvote' : 'downvote'} has been recorded.`,
    });
  };

  // Get selected destination name
  const getSelectedDestinationName = () => {
    if (!destinations || !Array.isArray(destinations)) return 'Loading...';
    const destination = destinations.find((d: Destination) => d.id === selectedDestinationId);
    return destination ? `${destination.name}, ${destination.country}` : 'Unknown Destination';
  };

  // Generate safety score color based on rating
  const getSafetyScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name || 'Traveler'}!</h1>
            <p className="text-gray-600">
              Your personalized travel safety dashboard is ready. Get the latest safety information for your destinations.
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Link href="/saved-items">
              <Button variant="outline" size="sm">
                <BookMarked className="mr-2 h-4 w-4" />
                Saved Places
              </Button>
            </Link>
            <Link href="/safety-alerts">
              <Button variant="outline" size="sm">
                <Bell className="mr-2 h-4 w-4" />
                Safety Alerts
              </Button>
            </Link>
            <Link href="/search/all">
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Destination
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="overview">
            <Home className="mr-2 h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="explore">
            <MapIcon className="mr-2 h-4 w-4" />
            Explore
          </TabsTrigger>
          <TabsTrigger value="safety-profile">
            <User className="mr-2 h-4 w-4" />
            Safety Profile
          </TabsTrigger>
          <TabsTrigger value="community">
            <Users className="mr-2 h-4 w-4" />
            Community
          </TabsTrigger>
          <TabsTrigger value="safety-alerts">
            <AlertCircle className="mr-2 h-4 w-4" />
            Safety Alerts
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab Content */}
        <TabsContent value="overview">
          {/* Activity summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Eye className="mr-2 h-5 w-5 text-primary" />
                  Recent Views
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">You've viewed 8 destinations in the last 30 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Activity className="mr-2 h-5 w-5 text-primary" />
                  Contributions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Safety Tips Added</p>
                    <Badge>3</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Helpful Ratings</p>
                    <Badge>1</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm">Community Impact</p>
                    <Badge variant="secondary">Helped 28 travelers</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Safety Tip
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <ShieldCheck className="mr-2 h-5 w-5 text-primary" />
                  Safety Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Your travel safety profile is 85% complete</p>
                <Link href="/profile/settings">
                  <Button variant="outline" size="sm" className="w-full flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Complete Your Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Destination Selector */}
          <div className="mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Select Destination</CardTitle>
                <CardDescription>
                  Choose a destination to view detailed safety information
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingDestinations ? (
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3].map(i => (
                      <Skeleton key={i} className="h-10 w-24 rounded-full" />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(destinations) && destinations.map((destination: Destination) => (
                      <Button
                        key={destination.id}
                        variant={selectedDestinationId === destination.id ? 'default' : 'outline'}
                        className="rounded-full"
                        onClick={() => setSelectedDestinationId(destination.id)}
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        {destination.name}, {destination.country}
                      </Button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Safety Information Nested Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="safety-tips">Safety Tips</TabsTrigger>
              <TabsTrigger value="neighborhoods">Neighborhoods</TabsTrigger>
              <TabsTrigger value="contribute">Contribute</TabsTrigger>
            </TabsList>

            {/* Detailed safety tabs content here */}
            <TabsContent value="overview">
              {/* Safety overview content */}
              <Card>
                <CardHeader>
                  <CardTitle>Safety Overview: {getSelectedDestinationName()}</CardTitle>
                  <CardDescription>
                    Overall safety ratings based on community feedback
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isLoadingSafetyRatings ? (
                    <div className="space-y-4">
                      <Skeleton className="h-8 w-full mb-2" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  ) : (
                    <>
                      {/* Overall Safety Score */}
                      <div className="bg-gray-50 rounded-lg p-4 border">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">Overall Safety Score</h3>
                          <div className="flex items-center">
                            <div className={`h-3 w-3 rounded-full ${getSafetyScoreColor(safetyRatings?.overallSafety || 0)} mr-2`}></div>
                            <span className="font-bold">{safetyRatings?.overallSafety || 'N/A'}/100</span>
                          </div>
                        </div>
                        <Progress value={safetyRatings?.overallSafety || 0} className="h-2" />
                        <p className="text-sm text-gray-500 mt-2">
                          Based on {safetyRatings?.totalRatings || 0} community ratings
                        </p>
                      </div>

                      {/* Detailed Safety Metrics */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <Home className="h-4 w-4 mr-2 text-primary" />
                                <span className="text-sm font-medium">Walkability</span>
                              </div>
                              <span className="text-sm font-bold">{safetyRatings?.walkability || 'N/A'}/100</span>
                            </div>
                            <Progress value={safetyRatings?.walkability || 0} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <Car className="h-4 w-4 mr-2 text-primary" />
                                <span className="text-sm font-medium">Public Transport</span>
                              </div>
                              <span className="text-sm font-bold">{safetyRatings?.publicTransport || 'N/A'}/100</span>
                            </div>
                            <Progress value={safetyRatings?.publicTransport || 0} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <Moon className="h-4 w-4 mr-2 text-primary" />
                                <span className="text-sm font-medium">Night Safety</span>
                              </div>
                              <span className="text-sm font-bold">{safetyRatings?.nightSafety || 'N/A'}/100</span>
                            </div>
                            <Progress value={safetyRatings?.nightSafety || 0} className="h-1.5" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <AlertTriangle className="h-4 w-4 mr-2 text-primary" />
                                <span className="text-sm font-medium">Harassment Risk</span>
                              </div>
                              <span className="text-sm font-bold">{safetyRatings?.harassmentRisk || 'N/A'}/100</span>
                            </div>
                            <Progress value={safetyRatings?.harassmentRisk || 0} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <Eye className="h-4 w-4 mr-2 text-primary" />
                                <span className="text-sm font-medium">Visibility to Authorities</span>
                              </div>
                              <span className="text-sm font-bold">{safetyRatings?.visibilityToAuthorities || 'N/A'}/100</span>
                            </div>
                            <Progress value={safetyRatings?.visibilityToAuthorities || 0} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="safety-tips">
              <Card>
                <CardHeader>
                  <CardTitle>Safety Tips: {getSelectedDestinationName()}</CardTitle>
                  <CardDescription>
                    Community-sourced safety advice for travelers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isLoadingSafetyTips ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <Card key={i}>
                          <CardContent className="p-4">
                            <div className="flex gap-4">
                              <Skeleton className="h-10 w-10 rounded-full" />
                              <div className="space-y-2 flex-1">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <>
                      {safetyTips && safetyTips.length > 0 ? (
                        <div className="grid gap-4">
                          {safetyTips.map((tip: SafetyTip) => (
                            <Card key={tip.id}>
                              <CardContent className="p-4">
                                <div className="flex justify-between items-start mb-3">
                                  <h3 className="font-medium">{tip.category}</h3>
                                  <div className="flex items-center gap-3">
                                    <Button 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => handleVote(tip.id, true)}
                                      className="h-8 px-2"
                                    >
                                      <ThumbsUp className="h-4 w-4 mr-1" />
                                      <span>{tip.upvotes || 0}</span>
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => handleVote(tip.id, false)}
                                      className="h-8 px-2"
                                    >
                                      <ThumbsDown className="h-4 w-4 mr-1" />
                                      <span>{tip.downvotes || 0}</span>
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground">{tip.content}</p>
                                <div className="flex justify-between items-center mt-3">
                                  <span className="text-xs text-muted-foreground">Posted by User{tip.userId}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {tip.createdAt ? new Date(tip.createdAt).toLocaleDateString() : 'Unknown date'}
                                  </span>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <h3 className="text-lg font-medium mb-2">No safety tips yet</h3>
                          <p className="text-sm text-muted-foreground mb-4">Be the first to share your knowledge about this destination</p>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Safety Tip
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="neighborhoods">
              <Card>
                <CardHeader>
                  <CardTitle>Neighborhood Safety: {getSelectedDestinationName()}</CardTitle>
                  <CardDescription>
                    Area-specific safety information for travelers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isLoadingNeighborhoods ? (
                    <div className="space-y-4">
                      <Skeleton className="h-8 w-full mb-2" />
                      <Skeleton className="h-24 w-full" />
                      <Skeleton className="h-16 w-full" />
                    </div>
                  ) : (
                    <>
                      {neighborhoods && neighborhoods.length > 0 ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm">Top Safest Neighborhoods</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  {neighborhoodScores && neighborhoodScores.slice(0, 3).map((n, i) => (
                                    <div key={i}>
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">{n.neighborhoodName}</span>
                                        <span className="text-sm font-bold">{n.averageSafetyScore}/100</span>
                                      </div>
                                      <Progress value={n.averageSafetyScore} className="h-1.5" />
                                      <p className="text-xs text-muted-foreground mt-1">Based on {n.reportCount} reports</p>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm">Areas to be Cautious</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  {neighborhoodScores && neighborhoodScores.slice(-3).reverse().map((n, i) => (
                                    <div key={i}>
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">{n.neighborhoodName}</span>
                                        <span className="text-sm font-bold">{n.averageSafetyScore}/100</span>
                                      </div>
                                      <Progress value={n.averageSafetyScore} className="h-1.5" />
                                      <p className="text-xs text-muted-foreground mt-1">Based on {n.reportCount} reports</p>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>

                          <div>
                            <h3 className="text-lg font-medium mb-3">Detailed Neighborhood Reports</h3>
                            <div className="space-y-4">
                              {neighborhoods.map((neighborhood: NeighborhoodReport) => (
                                <Card key={neighborhood.id}>
                                  <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <h3 className="font-medium flex items-center">
                                        <Building className="h-4 w-4 mr-2 text-primary" />
                                        {neighborhood.neighborhoodName}
                                      </h3>
                                      <div className="flex items-center">
                                        <div className={`h-3 w-3 rounded-full ${getSafetyScoreColor(neighborhood.safetyScore)} mr-2`}></div>
                                        <span className="font-medium">{neighborhood.safetyScore}/100</span>
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mb-3">{neighborhood.description}</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                      {neighborhood.bestTimeToVisit && (
                                        <div className="flex items-center">
                                          <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                                          <span>Best time: {neighborhood.bestTimeToVisit}</span>
                                        </div>
                                      )}
                                      {neighborhood.transportOptions && (
                                        <div className="flex items-center">
                                          <Car className="h-4 w-4 mr-2 text-muted-foreground" />
                                          <span>Transport: {neighborhood.transportOptions}</span>
                                        </div>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <h3 className="text-lg font-medium mb-2">No neighborhood data available</h3>
                          <p className="text-sm text-muted-foreground mb-4">We don't have neighborhood safety information for this destination yet</p>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Neighborhood Report
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="contribute">
              <Card>
                <CardHeader>
                  <CardTitle>Contribute Safety Information: {getSelectedDestinationName()}</CardTitle>
                  <CardDescription>
                    Share your insights to help other travelers stay safe
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center">
                          <Star className="mr-2 h-5 w-5 text-primary" />
                          Rate Safety
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold mb-2">Rate Safety</h3>
                            <p className="text-sm text-gray-600 mb-3">Share your experience about the overall safety of this destination</p>
                            <Button onClick={handleAddSafetyRating} className="w-full">
                              Add Safety Rating
                            </Button>
                          </div>

                          <div className="p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold mb-2">Safety Tips</h3>
                            <p className="text-sm text-gray-600 mb-3">Share your knowledge and tips about staying safe in this destination</p>
                            <Button onClick={handleAddSafetyTip} className="w-full">
                              Submit Safety Tip
                            </Button>
                          </div>

                          <div className="p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold mb-2">Neighborhood Report</h3>
                            <p className="text-sm text-gray-600 mb-3">Add information about specific neighborhoods or areas in this destination</p>
                            <Button onClick={handleAddNeighborhoodReport} className="w-full">
                              Report Neighborhood
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Report Data Issue</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">
                          Found incorrect or outdated information? Let us know so we can fix it.
                        </p>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Report Issue
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* Explore Tab Content */}
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Destinations</CardTitle>
              <CardDescription>
                Discover new destinations and find detailed safety information for your travels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/search/all">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <MapIcon className="mr-2 h-5 w-5 text-primary" />
                        Search Destinations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Find safety information for any city or region worldwide
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/saved-items">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <BookMarked className="mr-2 h-5 w-5 text-primary" />
                        Saved Destinations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Quick access to places you've bookmarked for future trips
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/search/popular">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <TrendingUp className="mr-2 h-5 w-5 text-primary" />
                        Popular Destinations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Discover trending destinations with high safety ratings
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </div>

              <div className="pt-4">
                <h3 className="text-lg font-medium mb-4">Recently Viewed</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {isLoadingDestinations ? (
                    Array(3).fill(0).map((_, i) => (
                      <Card key={i} className="h-24">
                        <CardContent className="p-4 flex items-center">
                          <Skeleton className="h-12 w-12 rounded-full mr-4" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-24" />
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    Array.isArray(destinations) && destinations.slice(0, 3).map((destination: Destination) => (
                      <Card key={destination.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <Link href={`/destination/${destination.id}`}>
                          <CardContent className="p-4 flex items-center">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                              <MapPin className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">{destination.name}</h4>
                              <p className="text-sm text-muted-foreground">{destination.country}</p>
                            </div>
                          </CardContent>
                        </Link>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Profile Tab Content */}
        <TabsContent value="safety-profile">
          <Card>
            <CardHeader>
              <CardTitle>Your Safety Profile</CardTitle>
              <CardDescription>
                Customize your personalized safety preferences and settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <ShieldCheck className="h-8 w-8 text-primary mr-3" />
                    <div>
                      <h3 className="font-medium">Profile Completion</h3>
                      <p className="text-sm text-muted-foreground">Update your profile to get personalized safety recommendations</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">85%</span>
                    <Badge variant="secondary">Silver Contributor</Badge>
                  </div>
                </div>
                <Progress value={85} className="h-2.5" />
                <div className="mt-4 text-sm text-muted-foreground">
                  <p>Complete your profile to unlock:</p>
                  <ul className="list-disc list-inside mt-2">
                    <li>Personalized safety recommendations</li>
                    <li>Early access to new features</li>
                    <li>Gold Contributor status</li>
                  </ul>
                </div>

                <Link href="/profile/settings">
                  <Button className="mt-4 w-full">
                    <User className="mr-2 h-4 w-4" />
                    Edit Safety Profile
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Safety Preferences</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <Shield className="h-4 w-4 mr-2 text-primary" />
                        <span>Solo female traveler settings</span>
                      </li>
                      <li className="flex items-center">
                        <Moon className="h-4 w-4 mr-2 text-primary" />
                        <span>Night safety alerts enabled</span>
                      </li>
                      <li className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        <span>Location tracking enabled</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Emergency Contacts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">2 emergency contacts added</p>
                    <Link href="/profile/settings">
                      <Button variant="outline" size="sm">
                        Manage Contacts
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Community Tab Content */}
        <TabsContent value="community">
          <Card>
            <CardHeader>
              <CardTitle>Community</CardTitle>
              <CardDescription>
                Connect with other travelers and share experiences and safety tips
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link href="/forums">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <MessageSquare className="mr-2 h-5 w-5 text-primary" />
                        Forums
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Join discussions with fellow travelers about safety and experiences
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/forums/new-post">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Plus className="mr-2 h-5 w-5 text-primary" />
                        Create Post
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Share your own safety tips or ask questions about specific destinations
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/forums/category/safety">
                  <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Shield className="mr-2 h-5 w-5 text-primary" />
                        Safety Discussions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Browse safety-focused discussions from our community
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </div>

              <div className="pt-4">
                <h3 className="text-lg font-medium mb-4">Recent Community Activity</h3>
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">New safety tip for Paris</h4>
                            <p className="text-sm text-muted-foreground">
                              User{i} shared a tip about transportation safety in Montmartre
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <Link href="/forums">
                        <Button variant="outline" size="sm">
                          View All Activity
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Alerts Tab Content */}
        <TabsContent value="safety-alerts">
          <Card>
            <CardHeader>
              <CardTitle>Safety Alerts</CardTitle>
              <CardDescription>
                Important updates and alerts for your saved destinations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <div className="flex items-center mb-4">
                  <AlertCircle className="h-6 w-6 text-primary mr-3" />
                  <div>
                    <h3 className="font-medium">Alert Settings</h3>
                    <p className="text-sm text-muted-foreground">Configure what types of alerts you receive and how</p>
                  </div>
                </div>

                <Link href="/safety-alerts/settings">
                  <Button variant="outline" className="w-full">
                    Manage Alert Settings
                  </Button>
                </Link>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Recent Alerts</h3>
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {[
                        { 
                          type: 'Transportation Strike', 
                          location: 'Paris, France',
                          severity: 'Medium',
                          date: '2 days ago',
                          color: 'bg-yellow-100 text-yellow-800'
                        },
                        { 
                          type: 'Weather Warning', 
                          location: 'Barcelona, Spain',
                          severity: 'Low',
                          date: '1 week ago',
                          color: 'bg-blue-100 text-blue-800'
                        },
                        { 
                          type: 'Local Protest', 
                          location: 'Rome, Italy',
                          severity: 'Medium',
                          date: '2 weeks ago',
                          color: 'bg-yellow-100 text-yellow-800'
                        }
                      ].map((alert, i) => (
                        <div key={i} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <AlertTriangle className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-medium text-sm">{alert.type}</h4>
                              <span className={`text-xs px-2 py-1 rounded-full ${alert.color}`}>
                                {alert.severity}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {alert.location}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{alert.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <Link href="/safety-alerts">
                        <Button variant="outline" size="sm">
                          View All Alerts
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;