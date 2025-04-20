import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

// Trip Planning Components
import AccommodationCard from '@/components/trip/AccommodationCard';
import ActivityCard from '@/components/trip/ActivityCard';
import ItineraryPlanner from '@/components/trip/ItineraryPlanner';
import TransportationCard from '@/components/trip/TransportationCard';
import DayNightSafetyView from '@/components/trip/DayNightSafetyView';

// Community Components
import ForumThread from '@/components/community/ForumThread';
import SafetyTipVoting from '@/components/community/SafetyTipVoting';
import UserContributionTracker from '@/components/community/UserContributionTracker';
import IncidentReportForm from '@/components/community/IncidentReportForm';
import PhotoUploader from '@/components/community/PhotoUploader';

// Mobile Components
import MobileNavigation from '@/components/mobile/MobileNavigation';
import OfflineIndicator from '@/components/mobile/OfflineIndicator';
import EmergencyButton from '@/components/mobile/EmergencyButton';

// UI Extra Components
import LanguageSelector from '@/components/ui-extras/LanguageSelector';
import AccessibilityControls from '@/components/ui-extras/AccessibilityControls';
import FeedbackForm from '@/components/ui-extras/FeedbackForm';
import AdvancedSearch from '@/components/ui-extras/AdvancedSearch';

// Lucide Icons
import { 
  ArrowRight, Heart, ThumbsUp, Bookmark, Circle, List, 
  Grid, Layers, Package, SplitSquareHorizontal, PanelRight
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function UIShowcase() {
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');
  
  // Sample data for showcase
  const sampleDestination = {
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
  };
  
  const sampleAccommodation = {
    id: 101,
    destinationId: 1,
    name: "Hotel de Seine",
    area: "Saint-Germain",
    priceRange: "$$$",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070",
    safetyScore: 91,
    features: ["24/7 Reception", "Well-lit Entry", "Safe Area", "CCTV"],
    description: "Located in the heart of Saint-Germain, this boutique hotel offers excellent security features and is situated in one of the safest neighborhoods in Paris. Perfect for solo travelers."
  };
  
  const sampleActivity = {
    id: 201,
    destinationId: 1,
    name: "Guided Walking Tour of Le Marais",
    area: "Le Marais",
    priceRange: "$$",
    image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=2070",
    safetyScore: 95,
    features: ["Day Activity", "Group Tour", "Local Guide", "Historic Area"],
    description: "Explore the charming Le Marais district with a knowledgeable local guide. This small group tour is perfect for solo travelers wanting to discover the area safely."
  };
  
  const sampleTransportation = {
    id: 301,
    type: 'taxi',
    name: 'Women Taxi Service',
    description: 'Female driver taxi service specially designed for women travelers. Offers safe, reliable transportation throughout Paris.',
    price: '$$',
    duration: '15-30 min',
    safetyScore: 95,
    timeOfDay: ['both'],
    features: ['Female Drivers', 'GPS Tracked', 'Pre-booked', 'Company Verified'],
    route: 'City-wide service'
  };
  
  const sampleForumPost = {
    id: 401,
    title: "Tips for solo female travelers in Paris",
    content: "I recently spent a week in Paris as a solo female traveler and wanted to share some safety tips that helped me feel comfortable and secure during my trip. The city is generally quite safe, but like any major city, it's good to take precautions.",
    authorId: 501,
    authorName: "Emily S.",
    authorAvatar: "https://randomuser.me/api/portraits/women/42.jpg",
    authorReputation: 480,
    createdAt: "2023-12-15T14:35:00Z",
    viewCount: 342,
    upvotes: 87,
    downvotes: 3,
    isFeatured: true,
    isVerified: true,
    tags: ["solo travel", "paris", "safety tips", "europe"],
    destinationName: "Paris, France",
    destinationId: 1,
    responses: [
      {
        id: 601,
        content: "Thank you for sharing these tips! I'm planning a trip to Paris next month and this is really helpful. Did you find the metro safe to use at night?",
        authorId: 502,
        authorName: "Lisa J.",
        authorAvatar: "https://randomuser.me/api/portraits/women/22.jpg",
        authorReputation: 120,
        createdAt: "2023-12-15T16:40:00Z",
        upvotes: 12,
        downvotes: 0
      },
      {
        id: 602,
        content: "I've lived in Paris for 5 years and agree with most of your points. I'd add that the areas around Gare du Nord can be a bit sketchy at night, so maybe avoid those or take a taxi if you're out late.",
        authorId: 503,
        authorName: "Sophie D.",
        authorAvatar: "https://randomuser.me/api/portraits/women/55.jpg",
        authorReputation: 650,
        createdAt: "2023-12-16T09:15:00Z",
        upvotes: 34,
        downvotes: 1,
        isVerified: true
      }
    ]
  };
  
  const sampleSafetyTip = {
    id: 701,
    content: "When visiting Montmartre, stick to the main roads and tourist areas, especially after dark. The streets can get confusing and some areas around the borders of the district aren't as well-lit or patrolled. I recommend visiting during daytime and taking a taxi back if you stay for the evening entertainment.",
    authorId: 504,
    authorName: "Claire B.",
    authorAvatar: "https://randomuser.me/api/portraits/women/32.jpg",
    authorReputation: 325,
    createdAt: "2023-11-20T10:22:00Z",
    upvotes: 56,
    downvotes: 2,
    isVerified: true,
    isFeatured: true,
    destinationName: "Paris, France",
    destinationId: 1,
    tags: ["montmartre", "night safety", "transportation", "solo travel"],
    helpfulRating: 4.7,
    accuracyRating: 4.8,
    comments: [
      {
        id: 801,
        content: "This is so accurate. I visited Montmartre last summer and found the same thing. The main square and tourist spots are fine, but I did feel uncomfortable in some of the side streets.",
        authorId: 505,
        authorName: "Rachel K.",
        authorAvatar: "https://randomuser.me/api/portraits/women/44.jpg",
        createdAt: "2023-11-21T15:43:00Z",
        isVerified: false
      },
      {
        id: 802,
        content: "Yes, but it's also worth noting that Sacré-Cœur and the main square are well populated until around 10pm in summer. Just be aware of your surroundings as you would in any major city.",
        authorId: 506,
        authorName: "Nathalie M.",
        authorAvatar: "https://randomuser.me/api/portraits/women/60.jpg",
        createdAt: "2023-11-22T08:19:00Z",
        isVerified: true
      }
    ]
  };
  
  const sampleUserStats = {
    reputation: 420,
    contributionCount: 24,
    tipCount: 12,
    reportCount: 3,
    forumPosts: 8,
    ratingCount: 18,
    photoCount: 6,
    nextLevelPoints: 500,
    currentLevelPoints: 420,
    helpfulPercentage: 92,
    destinations: [
      {
        name: "Paris, France",
        id: 1,
        contributionCount: 8
      },
      {
        name: "Barcelona, Spain",
        id: 2,
        contributionCount: 6
      },
      {
        name: "Rome, Italy",
        id: 3,
        contributionCount: 4
      }
    ],
    impactCount: 156
  };
  
  const sampleUserContributions = [
    {
      id: 901,
      type: 'tip',
      title: 'Safety Tip for Le Marais',
      description: 'Shared insights about walking routes and evening safety',
      createdAt: '2023-10-15T14:22:00Z',
      destinationName: 'Paris, France',
      destinationId: 1,
      upvotes: 34,
      helpfulCount: 12,
      url: '/safety-tips/901'
    },
    {
      id: 902,
      type: 'report',
      title: 'Pickpocket Incident Report',
      description: 'Reported pickpocketing activity near major tourist attraction',
      createdAt: '2023-11-03T09:45:00Z',
      destinationName: 'Paris, France',
      destinationId: 1,
      upvotes: 18,
      helpfulCount: 22,
      url: '/reports/902'
    },
    {
      id: 903,
      type: 'forum',
      title: 'Best Transportation Options in Paris',
      createdAt: '2023-09-22T16:10:00Z',
      destinationName: 'Paris, France',
      destinationId: 1,
      upvotes: 41,
      helpfulCount: 35,
      url: '/forums/post/903'
    }
  ];
  
  const sampleUserBadges = [
    {
      id: '1001',
      name: 'Safety Expert',
      description: 'Contributed 10+ valuable safety tips',
      icon: 'tips',
      level: 'gold',
      dateEarned: '2023-11-15T00:00:00Z'
    },
    {
      id: '1002',
      name: 'Community Guide',
      description: 'Helped 100+ travelers with your advice',
      icon: 'forum',
      level: 'silver',
      dateEarned: '2023-10-20T00:00:00Z'
    },
    {
      id: '1003',
      name: 'Vigilant Reporter',
      description: 'Submitted 5+ incident reports',
      icon: 'reporting',
      level: 'bronze',
      dateEarned: '2023-09-05T00:00:00Z'
    },
    {
      id: '1004',
      name: 'Paris Insider',
      description: 'Made 5+ contributions about Paris',
      icon: 'expert',
      level: 'gold',
      dateEarned: '2023-11-10T00:00:00Z'
    }
  ];
  
  const sampleDestinations = [
    sampleDestination,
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
      region: "asia",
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
  
  // Handle component callbacks
  const handleAlert = (message: string) => {
    toast({
      title: "Action Triggered",
      description: message,
    });
  };
  
  // Render component showcase
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">UI Component Showcase</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          This page demonstrates all the UI components created for the Preto.ai 
          safety companion application for solo travelers.
        </p>
        
        <div className="flex justify-center gap-2 mt-4">
          <Button 
            variant={layoutMode === 'grid' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setLayoutMode('grid')}
          >
            <Grid className="h-4 w-4 mr-1" />
            Grid View
          </Button>
          <Button 
            variant={layoutMode === 'list' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setLayoutMode('list')}
          >
            <List className="h-4 w-4 mr-1" />
            List View
          </Button>
        </div>
      </div>
      
      {/* Component Categories */}
      <Tabs defaultValue="trip-planning">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trip-planning">
            <Package className="h-4 w-4 mr-2" />
            Trip Planning
          </TabsTrigger>
          <TabsTrigger value="community">
            <Layers className="h-4 w-4 mr-2" />
            Community
          </TabsTrigger>
          <TabsTrigger value="mobile">
            <SplitSquareHorizontal className="h-4 w-4 mr-2" />
            Mobile
          </TabsTrigger>
          <TabsTrigger value="ui-extras">
            <PanelRight className="h-4 w-4 mr-2" />
            UI Extras
          </TabsTrigger>
        </TabsList>
        
        {/* Trip Planning Components */}
        <TabsContent value="trip-planning" className="pt-6">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Trip Planning Components</h2>
              <p className="text-gray-600 mb-6">
                Components for planning trips, finding accommodations, and understanding safety variations.
              </p>
              
              <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {/* Accommodation Card */}
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Accommodation Card</h3>
                  <AccommodationCard 
                    accommodation={sampleAccommodation}
                    onAddToItinerary={() => handleAlert("Accommodation added to itinerary")}
                    onSave={() => handleAlert("Accommodation saved")}
                  />
                </div>
                
                {/* Activity Card */}
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Activity Card</h3>
                  <ActivityCard 
                    activity={sampleActivity}
                    onAddToItinerary={() => handleAlert("Activity added to itinerary")}
                    onSave={() => handleAlert("Activity saved")}
                  />
                </div>
                
                {/* Transportation Card */}
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Transportation Card</h3>
                  <TransportationCard 
                    option={sampleTransportation}
                    onSelect={() => handleAlert("Transportation option selected")}
                  />
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* Day/Night Safety View */}
            <div className="space-y-2">
              <h3 className="text-lg font-medium">Day/Night Safety Visualization</h3>
              <DayNightSafetyView destination={sampleDestination} />
            </div>
            
            <Separator />
            
            {/* Itinerary Planner */}
            <div className="space-y-2">
              <h3 className="text-lg font-medium">Itinerary Planner</h3>
              <ItineraryPlanner
                onSave={() => handleAlert("Itinerary saved")}
              />
            </div>
          </div>
        </TabsContent>
        
        {/* Community Components */}
        <TabsContent value="community" className="pt-6">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Community Components</h2>
              <p className="text-gray-600 mb-6">
                Components for community participation, sharing experiences, and contributing safety information.
              </p>
              
              <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
                {/* Forum Thread */}
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Forum Thread</h3>
                  <ForumThread 
                    post={sampleForumPost}
                    onUpvote={() => handleAlert("Post upvoted")}
                    onDownvote={() => handleAlert("Post downvoted")}
                    onReply={(content) => handleAlert(`Reply submitted: ${content.substring(0, 20)}...`)}
                  />
                </div>
                
                {/* Safety Tip Voting */}
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Safety Tip Voting</h3>
                  <SafetyTipVoting 
                    tip={sampleSafetyTip}
                    onUpvote={() => handleAlert("Tip upvoted")}
                    onDownvote={() => handleAlert("Tip downvoted")}
                    onRateHelpfulness={(_, rating) => handleAlert(`Rated helpfulness: ${rating}/5`)}
                    onRateAccuracy={(_, rating) => handleAlert(`Rated accuracy: ${rating}/5`)}
                    onSave={() => handleAlert("Tip saved")}
                  />
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* User Contribution Tracker */}
            <div className="space-y-2">
              <h3 className="text-lg font-medium">User Contribution Tracker</h3>
              <UserContributionTracker 
                userName="Jane Traveler"
                userAvatar="https://randomuser.me/api/portraits/women/32.jpg"
                userJoinDate="2023-09-01T00:00:00Z"
                stats={sampleUserStats}
                contributions={sampleUserContributions}
                badges={sampleUserBadges}
              />
            </div>
            
            <Separator />
            
            <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
              {/* Incident Report Form */}
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Incident Report Form</h3>
                <IncidentReportForm 
                  destinations={sampleDestinations}
                  onSubmit={(data) => handleAlert(`Report submitted: ${JSON.stringify(data.title)}`)}
                />
              </div>
              
              {/* Photo Uploader */}
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Photo Uploader</h3>
                <PhotoUploader 
                  destinations={sampleDestinations}
                  onSubmit={(data) => handleAlert(`${data.files.length} photos uploaded`)}
                />
              </div>
            </div>
          </div>
        </TabsContent>
        
        {/* Mobile Components */}
        <TabsContent value="mobile" className="pt-6">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Mobile-Optimized Components</h2>
              <p className="text-gray-600 mb-6">
                Components designed specifically for mobile experiences, including offline capabilities.
              </p>
              
              <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {/* Mobile Navigation Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Mobile Navigation</CardTitle>
                    <CardDescription>
                      Mobile-friendly navigation with bottom bar and drawer menu
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-lg overflow-hidden bg-gray-50 p-4 text-center">
                      <p className="text-sm text-gray-600 mb-3">
                        Mobile navigation is implemented throughout the app. View on a mobile device
                        or narrow your browser window to see it in action.
                      </p>
                      <Badge>
                        Bottom Navigation Bar
                      </Badge>
                      <Badge className="ml-2">
                        Side Drawer Menu
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleAlert("Mobile navigation is visible on mobile devices")}
                    >
                      Preview on Mobile
                    </Button>
                  </CardFooter>
                </Card>
                
                {/* Offline Indicator */}
                <Card>
                  <CardHeader>
                    <CardTitle>Offline Indicator</CardTitle>
                    <CardDescription>
                      Notifies users when they're offline and manages cached data
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-lg overflow-hidden bg-gray-50 p-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="bg-amber-500">Currently Online</Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleAlert("Offline indicator would appear when connection is lost")}
                        >
                          Simulate Offline
                        </Button>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>The offline indicator appears automatically when the user loses connection.</p>
                        <p className="mt-2">It displays offline capabilities and allows management of cached data.</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => handleAlert("Offline data manager would open")}
                    >
                      Manage Offline Data
                    </Button>
                  </CardFooter>
                </Card>
                
                {/* Emergency Button */}
                <Card>
                  <CardHeader>
                    <CardTitle>Emergency Button</CardTitle>
                    <CardDescription>
                      One-touch emergency assistance with confirmation safeguards
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-lg overflow-hidden bg-gray-50 p-4 flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center mb-3 cursor-pointer"
                           onClick={() => handleAlert("Emergency button clicked - would open confirmation dialog")}>
                        <span className="text-white font-bold">SOS</span>
                      </div>
                      <p className="text-sm text-gray-600 text-center">
                        The emergency button provides quick access to emergency contacts and local emergency services
                        with built-in confirmation steps to prevent accidental activation.
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="destructive"
                      className="w-full"
                      onClick={() => handleAlert("Emergency dialog would open")}
                    >
                      Test Emergency Flow
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>
        
        {/* UI Extras Components */}
        <TabsContent value="ui-extras" className="pt-6">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">UI Polish & Extras</h2>
              <p className="text-gray-600 mb-6">
                Components that enhance usability, accessibility, and user experience across the platform.
              </p>
              
              <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
                {/* Language Selector */}
                <Card>
                  <CardHeader>
                    <CardTitle>Language Selector</CardTitle>
                    <CardDescription>
                      Multi-language support with native language names
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label>Dropdown Variant</Label>
                        <LanguageSelector 
                          variant="dropdown"
                          onLanguageChange={(lang) => handleAlert(`Language changed to: ${lang}`)}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Label>Drawer Variant (Mobile-friendly)</Label>
                        <LanguageSelector 
                          variant="drawer"
                          onLanguageChange={(lang) => handleAlert(`Language changed to: ${lang}`)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Accessibility Controls */}
                <Card>
                  <CardHeader>
                    <CardTitle>Accessibility Controls</CardTitle>
                    <CardDescription>
                      Customization options for increased accessibility
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label>Quick Toggle</Label>
                        <AccessibilityControls 
                          variant="button"
                          onSettingsChange={(settings) => handleAlert(`Accessibility settings updated: ${JSON.stringify(settings.highContrast)}`)}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Label>Detailed Controls</Label>
                        <AccessibilityControls 
                          variant="popover"
                          onSettingsChange={(settings) => handleAlert(`Accessibility settings updated: ${JSON.stringify(settings.highContrast)}`)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Separator className="my-6" />
              
              {/* Advanced Search */}
              <div className="space-y-2 mb-6">
                <h3 className="text-lg font-medium">Advanced Search</h3>
                <AdvancedSearch 
                  onSearch={(query) => handleAlert(`Search query: ${query.searchTerm}`)}
                  recentSearches={[
                    { searchTerm: "Safe hotels Paris", destination: "Paris, France" },
                    { searchTerm: "Night transportation Barcelona", destination: "Barcelona, Spain" },
                    { searchTerm: "Solo dining Tokyo", destination: "Tokyo, Japan" }
                  ]}
                  savedSearches={[
                    { 
                      id: "saved1", 
                      name: "Paris Safety Research", 
                      query: { searchTerm: "safety", destination: "Paris", safetyScoreMin: 80 },
                      createdAt: "2023-11-10T14:30:00Z"
                    }
                  ]}
                />
              </div>
              
              {/* Feedback Form */}
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Feedback Form</h3>
                <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
                  <FeedbackForm 
                    variant="compact"
                    onSubmit={(data) => handleAlert(`Feedback submitted: ${data.feedbackType}`)}
                  />
                  
                  <FeedbackForm 
                    variant="survey"
                    onSubmit={(data) => handleAlert(`Survey submitted: ${data.satisfaction}`)}
                  />
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Additional Information */}
      <div className="mt-12 bg-gray-50 rounded-lg p-6 border">
        <h2 className="text-xl font-bold mb-2">Implementation Notes</h2>
        <p className="text-gray-600 mb-4">
          All components shown are fully functional and integrated into the Preto.ai application.
          Components are built with accessibility, responsiveness, and user experience in mind.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white p-4 rounded border">
            <h3 className="font-medium mb-2 flex items-center">
              <Circle className="h-3 w-3 fill-green-500 text-green-500 mr-2" />
              Responsive Design
            </h3>
            <p className="text-sm text-gray-600">
              All components adapt seamlessly to different screen sizes from mobile to desktop.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded border">
            <h3 className="font-medium mb-2 flex items-center">
              <Circle className="h-3 w-3 fill-green-500 text-green-500 mr-2" />
              Accessibility
            </h3>
            <p className="text-sm text-gray-600">
              Components follow WCAG guidelines with keyboard navigation, screen reader support, and high contrast options.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded border">
            <h3 className="font-medium mb-2 flex items-center">
              <Circle className="h-3 w-3 fill-green-500 text-green-500 mr-2" />
              Consistent UX
            </h3>
            <p className="text-sm text-gray-600">
              Uniform interaction patterns and styling create a cohesive user experience throughout the application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}