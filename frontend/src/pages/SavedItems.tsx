import React, { useState } from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getSafetyColor } from '@/lib/constants';
import { MapPin, BookMarked, HotelIcon, Activity, Trash2, Star, StarHalf } from 'lucide-react';

// Mock data for saved items
const mockDestinations = [
  { 
    id: 1, 
    name: 'Amsterdam', 
    country: 'Netherlands', 
    image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 85,
    savedAt: new Date('2024-02-15')
  },
  { 
    id: 2, 
    name: 'Barcelona', 
    country: 'Spain', 
    image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 78,
    savedAt: new Date('2024-03-01')
  },
  { 
    id: 3, 
    name: 'Paris', 
    country: 'France', 
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 82,
    savedAt: new Date('2024-03-10')
  },
];

const mockAccommodations = [
  {
    id: 1,
    name: 'Canal View Hotel',
    area: 'Jordaan, Amsterdam',
    destinationId: 1,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 90,
    priceRange: '€€€',
    savedAt: new Date('2024-02-20')
  },
  {
    id: 2,
    name: 'Barcelona Beach Resort',
    area: 'Barceloneta, Barcelona',
    destinationId: 2,
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 86,
    priceRange: '€€',
    savedAt: new Date('2024-03-05')
  },
];

const mockActivities = [
  {
    id: 1,
    name: 'Canal Cruise Tour',
    area: 'Central, Amsterdam',
    destinationId: 1,
    image: 'https://images.unsplash.com/photo-1605101479435-006c41796e4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 95,
    priceRange: '€€',
    savedAt: new Date('2024-02-25')
  },
  {
    id: 2,
    name: 'Sagrada Familia Visit',
    area: 'Eixample, Barcelona',
    destinationId: 2,
    image: 'https://images.unsplash.com/photo-1583779457094-ab6f77f7bf57?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    safetyScore: 92,
    priceRange: '€',
    savedAt: new Date('2024-03-07')
  },
];

const SavedItems = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('destinations');
  
  // In a real app, these would be API calls with useState/useEffect or react-query
  const destinations = mockDestinations;
  const accommodations = mockAccommodations;
  const activities = mockActivities;
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Saved Items</h1>
            <p className="text-muted-foreground">
              Manage your saved destinations, accommodations, and activities.
            </p>
          </div>
          <BookMarked className="h-12 w-12 text-primary" />
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8 w-full max-w-md mx-auto grid grid-cols-3">
            <TabsTrigger value="destinations" className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Destinations
            </TabsTrigger>
            <TabsTrigger value="accommodations" className="flex items-center">
              <HotelIcon className="h-4 w-4 mr-2" />
              Accommodations
            </TabsTrigger>
            <TabsTrigger value="activities" className="flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              Activities
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="destinations">
            {destinations.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <MapPin className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-medium mb-2">No Saved Destinations</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't saved any destinations yet.
                  </p>
                  <Link href="/search/all">
                    <Button>
                      Explore Destinations
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {destinations.map((destination) => (
                  <Card key={destination.id} className="overflow-hidden group">
                    <div className="relative h-48">
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: `url(${destination.image})` }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <Button size="icon" variant="outline" className="h-8 w-8 bg-white/80 hover:bg-white">
                          <Star className="h-4 w-4 text-yellow-500" />
                        </Button>
                        <Button size="icon" variant="outline" className="h-8 w-8 bg-white/80 hover:bg-white">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <Badge 
                          className={`${getSafetyColor(destination.safetyScore)} text-white`}
                        >
                          Safety: {destination.safetyScore}/100
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1">{destination.name}</h3>
                      <p className="text-muted-foreground mb-3">{destination.country}</p>
                      <div className="flex justify-between items-center">
                        <Link href={`/destination/${destination.id}`}>
                          <span className="text-primary font-medium hover:underline cursor-pointer">View Details</span>
                        </Link>
                        <span className="text-sm text-muted-foreground">
                          Saved on {formatDate(destination.savedAt)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="accommodations">
            {accommodations.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <HotelIcon className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-medium mb-2">No Saved Accommodations</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't saved any accommodations yet.
                  </p>
                  <Button>Explore Places to Stay</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accommodations.map((accommodation) => (
                  <Card key={accommodation.id} className="overflow-hidden group">
                    <div className="relative h-48">
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: `url(${accommodation.image})` }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <Button size="icon" variant="outline" className="h-8 w-8 bg-white/80 hover:bg-white">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      <div className="absolute bottom-3 left-3 flex space-x-2">
                        <Badge 
                          className={`${getSafetyColor(accommodation.safetyScore)} text-white`}
                        >
                          Safety: {accommodation.safetyScore}/100
                        </Badge>
                        <Badge variant="outline" className="bg-white text-foreground">
                          {accommodation.priceRange}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1">{accommodation.name}</h3>
                      <p className="text-muted-foreground mb-3">{accommodation.area}</p>
                      <div className="flex justify-between items-center">
                        <Link href={`/destination/${accommodation.destinationId}?accommodation=${accommodation.id}`}>
                          <span className="text-primary font-medium hover:underline cursor-pointer">View Details</span>
                        </Link>
                        <span className="text-sm text-muted-foreground">
                          Saved on {formatDate(accommodation.savedAt)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="activities">
            {activities.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Activity className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-medium mb-2">No Saved Activities</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't saved any activities yet.
                  </p>
                  <Button>Find Things to Do</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activities.map((activity) => (
                  <Card key={activity.id} className="overflow-hidden group">
                    <div className="relative h-48">
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: `url(${activity.image})` }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <Button size="icon" variant="outline" className="h-8 w-8 bg-white/80 hover:bg-white">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      <div className="absolute bottom-3 left-3 flex space-x-2">
                        <Badge 
                          className={`${getSafetyColor(activity.safetyScore)} text-white`}
                        >
                          Safety: {activity.safetyScore}/100
                        </Badge>
                        <Badge variant="outline" className="bg-white text-foreground">
                          {activity.priceRange}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1">{activity.name}</h3>
                      <p className="text-muted-foreground mb-3">{activity.area}</p>
                      <div className="flex justify-between items-center">
                        <Link href={`/destination/${activity.destinationId}?activity=${activity.id}`}>
                          <span className="text-primary font-medium hover:underline cursor-pointer">View Details</span>
                        </Link>
                        <span className="text-sm text-muted-foreground">
                          Saved on {formatDate(activity.savedAt)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
  );
};

export default SavedItems;