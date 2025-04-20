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
  Compass,
  Search,
  Globe,
  Filter,
  X,
  // Renamed Map to MapIcon to avoid conflict with JavaScript built-in Map
  Map as MapIcon 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Destination } from '@/lib/types';

// Import our enhanced components
import Map from '@/components/search/Map';
import SafetyScore from '@/components/search/SafetyScore';
import RealTimeAlerts from '@/components/safety/RealTimeAlerts';

// Sample destinations for demonstration
const sampleDestinations: Destination[] = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    region: "europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073",
    safetyScore: 82,
    walkability: 90,
    publicTransport: 88,
    harassmentLevel: 75,
    pettyCrime: 65,
    medicalAccess: 90,
    description: "Paris is generally considered safe for solo female travelers, with excellent public transportation and medical facilities. Be cautious of pickpockets in tourist areas and crowded metro stations.",
    sentimentAnalysis: {
      positive: 78,
      terms: ["walkable", "metro", "cafes", "well-lit", "accessible", "police", "tourist-friendly"]
    },
    neighborhoods: [
      { name: "Le Marais", safety: 88 },
      { name: "Saint-Germain", safety: 92 },
      { name: "Montmartre", safety: 72 },
      { name: "Latin Quarter", safety: 85 },
      { name: "Belleville", safety: 68 }
    ]
  },
  {
    id: 2,
    name: "Barcelona",
    country: "Spain",
    region: "europe",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=2070",
    safetyScore: 75,
    walkability: 88,
    publicTransport: 85,
    harassmentLevel: 70,
    pettyCrime: 60,
    medicalAccess: 85,
    description: "Barcelona is popular among solo travelers but requires awareness regarding pickpocketing, especially in crowded tourist areas like Las Ramblas. The city offers excellent walkability and public transportation.",
    sentimentAnalysis: {
      positive: 70,
      terms: ["beautiful", "lively", "beaches", "pickpocketing", "walking", "transit", "late-night"]
    },
    neighborhoods: [
      { name: "Eixample", safety: 85 },
      { name: "Gracia", safety: 90 },
      { name: "Gothic Quarter", safety: 65 },
      { name: "El Raval", safety: 55 },
      { name: "Barceloneta", safety: 75 }
    ]
  },
  {
    id: 3,
    name: "Tokyo",
    country: "Japan",
    region: "india",
    image: "https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=2077",
    safetyScore: 95,
    walkability: 80,
    publicTransport: 98,
    harassmentLevel: 90,
    pettyCrime: 92,
    medicalAccess: 90,
    description: "Tokyo is considered one of the safest major cities in the world with exceptionally low crime rates. The public transportation system is excellent, and most areas are safe to walk even late at night.",
    sentimentAnalysis: {
      positive: 92,
      terms: ["safe", "clean", "organized", "respectful", "trains", "night", "reliable"]
    },
    neighborhoods: [
      { name: "Shibuya", safety: 92 },
      { name: "Shinjuku", safety: 88 },
      { name: "Ginza", safety: 95 },
      { name: "Asakusa", safety: 90 },
      { name: "Roppongi", safety: 82 }
    ]
  }
];

const EnhancedDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedDestination, setSelectedDestination] = useState<Destination>(sampleDestinations[0]);
  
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Latest Safety Update: {selectedDestination.name}</CardTitle>
                  <CardDescription>
                    Recently updated safety information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Safety overview content - simplified for demo */}
                    <div className="md:w-1/2">
                      <SafetyScore destination={selectedDestination} />
                    </div>
                    
                    {/* Alerts column */}
                    <div className="md:w-1/2">
                      <RealTimeAlerts destinationId={selectedDestination.id} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <div className="space-y-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <MapPin className="mr-2 h-5 w-5 text-primary" />
                      Your Destinations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sampleDestinations.map(destination => (
                        <div 
                          key={destination.id}
                          className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                            selectedDestination.id === destination.id 
                              ? 'bg-primary text-white' 
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                          onClick={() => setSelectedDestination(destination)}
                        >
                          <div className="flex items-center">
                            <div className={`h-2 w-2 rounded-full mr-2 ${
                              destination.safetyScore >= 80 ? 'bg-green-500' : 
                              destination.safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}></div>
                            <span className="font-medium">{destination.name}, {destination.country}</span>
                          </div>
                          <Badge className={`${
                            selectedDestination.id === destination.id 
                              ? 'bg-white text-primary' 
                              : `bg-${destination.safetyScore >= 80 ? 'green' : destination.safetyScore >= 60 ? 'yellow' : 'red'}-100 border-${destination.safetyScore >= 80 ? 'green' : destination.safetyScore >= 60 ? 'yellow' : 'red'}-200 text-${destination.safetyScore >= 80 ? 'green' : destination.safetyScore >= 60 ? 'yellow' : 'red'}-600`
                          }`}>
                            {destination.safetyScore}
                          </Badge>
                        </div>
                      ))}
                      
                      <Button variant="outline" size="sm" className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Destination
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <AlertCircle className="mr-2 h-5 w-5 text-primary" />
                      Safety Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RealTimeAlerts />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Explore Tab Content - New Map Interface */}
        <TabsContent value="explore">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Explore Map</CardTitle>
                      <CardDescription>
                        View safety information with neighborhood-level details
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Globe className="h-4 w-4 mr-1" />
                        View Full Map
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Map 
                    destinations={sampleDestinations} 
                    selectedDestination={selectedDestination}
                    onSelectDestination={setSelectedDestination}
                  />
                </CardContent>
              </Card>
            </div>
            <div>
              <div className="space-y-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <Search className="h-5 w-5 mr-2 text-primary" />
                      Find Destinations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Input placeholder="Search for a city or country..." />
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium">Popular Regions</h4>
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                            <Filter className="h-3 w-3 mr-1" />
                            Filter
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" size="sm" className="justify-start">
                            <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                            Europe
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>
                            Asia
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                            Americas
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            <span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span>
                            Africa
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Render the safety score component */}
                <SafetyScore destination={selectedDestination} />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Safety Profile Tab Content */}
        <TabsContent value="safety-profile">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Your Safety Profile</CardTitle>
                  <CardDescription>
                    Customize your safety preferences and personal details
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h3 className="font-medium mb-2 flex items-center">
                          <Shield className="h-4 w-4 mr-2 text-primary" />
                          Safety Preferences
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Minimum Safety Score</span>
                            <span className="text-sm font-medium">75/100</span>
                          </div>
                          <Progress value={75} className="h-2" />
                          
                          <div className="space-y-2 mt-4">
                            <h4 className="text-xs font-medium">Priority Concerns</h4>
                            <div className="flex flex-wrap gap-2">
                              <Badge variant="outline" className="bg-primary/10">Walkability</Badge>
                              <Badge variant="outline" className="bg-primary/10">Public Transport</Badge>
                              <Badge variant="outline" className="bg-primary/10">Low Harassment</Badge>
                              <Badge variant="outline">Medical Access</Badge>
                              <Badge variant="outline">Petty Crime</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h3 className="font-medium mb-2 flex items-center">
                          <Bell className="h-4 w-4 mr-2 text-primary" />
                          Alert Settings
                        </h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Email Alerts</span>
                            <div className="h-5 w-9 bg-primary rounded-full relative">
                              <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Critical Safety Notifications</span>
                            <div className="h-5 w-9 bg-primary rounded-full relative">
                              <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Daily Safety Updates</span>
                            <div className="h-5 w-9 bg-gray-300 rounded-full relative">
                              <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h3 className="font-medium mb-2 flex items-center">
                          <User className="h-4 w-4 mr-2 text-primary" />
                          Personal Information
                        </h3>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <p className="text-xs text-gray-500">Full Name</p>
                              <p className="text-sm font-medium">{user?.name || 'Jane Doe'}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Email</p>
                              <p className="text-sm font-medium">{user?.email || 'jane@example.com'}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Emergency Contact</p>
                            <p className="text-sm font-medium">+1-555-123-4567</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Travel Experience</p>
                            <div className="flex gap-1 mt-1">
                              <Badge>Intermediate</Badge>
                              <Badge variant="outline">15 countries</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h3 className="font-medium mb-2 flex items-center">
                          <AlertTriangle className="h-4 w-4 mr-2 text-primary" />
                          Safety Network
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-gray-600">Share your real-time location with trusted contacts during your travels</p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between p-2 bg-white rounded">
                              <span className="text-sm">Mom</span>
                              <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">Active</Badge>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-white rounded">
                              <span className="text-sm">Jessica (Friend)</span>
                              <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200">Inactive</Badge>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="w-full">
                            <Plus className="h-3 w-3 mr-1" />
                            Add Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <div className="space-y-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                      Profile Completion
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Overall Completion</span>
                        <span className="text-sm font-bold">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                            <span className="text-xs">Personal Info</span>
                          </div>
                          <span className="text-xs font-medium">100%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                            <span className="text-xs">Safety Preferences</span>
                          </div>
                          <span className="text-xs font-medium">100%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-yellow-500 mr-2"></div>
                            <span className="text-xs">Alert Settings</span>
                          </div>
                          <span className="text-xs font-medium">67%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-red-500 mr-2"></div>
                            <span className="text-xs">Safety Network</span>
                          </div>
                          <span className="text-xs font-medium">33%</span>
                        </div>
                      </div>
                      
                      <Button className="w-full">
                        Complete Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Community Tab Content */}
        <TabsContent value="community">
          <Card>
            <CardHeader>
              <CardTitle>Community Forum</CardTitle>
              <CardDescription>
                Connect with other travelers and share safety tips
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-12">
                Community forum will be available soon!
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Alerts Tab Content */}
        <TabsContent value="safety-alerts">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <RealTimeAlerts showFullDetails />
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-primary" />
                    Alert Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Alert Types</h4>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <input type="checkbox" id="crime" className="rounded mr-2" defaultChecked />
                          <label htmlFor="crime" className="text-sm">Crime</label>
                        </div>
                        <div className="flex items-center">
                          <input type="checkbox" id="weather" className="rounded mr-2" defaultChecked />
                          <label htmlFor="weather" className="text-sm">Weather</label>
                        </div>
                        <div className="flex items-center">
                          <input type="checkbox" id="transportation" className="rounded mr-2" defaultChecked />
                          <label htmlFor="transportation" className="text-sm">Transportation</label>
                        </div>
                        <div className="flex items-center">
                          <input type="checkbox" id="health" className="rounded mr-2" defaultChecked />
                          <label htmlFor="health" className="text-sm">Health</label>
                        </div>
                        <div className="flex items-center">
                          <input type="checkbox" id="civil_unrest" className="rounded mr-2" defaultChecked />
                          <label htmlFor="civil_unrest" className="text-sm">Civil Unrest</label>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Notification Methods</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">In-App</span>
                          <div className="h-5 w-9 bg-primary rounded-full relative">
                            <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Email</span>
                          <div className="h-5 w-9 bg-primary rounded-full relative">
                            <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">SMS</span>
                          <div className="h-5 w-9 bg-gray-300 rounded-full relative">
                            <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full">
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" />
                    Monitored Locations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleDestinations.map(destination => (
                      <div key={destination.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center">
                          <div className={`h-2 w-2 rounded-full mr-2 ${
                            destination.safetyScore >= 80 ? 'bg-green-500' : 
                            destination.safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}></div>
                          <span className="text-sm font-medium">{destination.name}, {destination.country}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Location
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EnhancedDashboard;