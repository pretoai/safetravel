import React from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getSafetyColor } from '@/lib/constants';
import { getFeaturedDestinations, Destination } from '@/lib/api';

const FeaturedDestinations: React.FC = () => {
  const { data: destinations = [], isLoading, error } = useQuery<Destination[]>({
    queryKey: ['featuredDestinations'],
    queryFn: getFeaturedDestinations
  });

  if (error) {
    return (
      <div className="my-12">
        <h2 className="font-heading font-bold text-2xl md:text-3xl mb-8">Featured Destinations</h2>
        <div className="bg-red-50 p-4 rounded-lg text-red-800">
          <p>Sorry, we couldn't load the featured destinations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-12">
      <h2 className="font-heading font-bold text-2xl md:text-3xl mb-8">Featured Destinations</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading 
          ? Array.from({ length: 6 }).map((_, index) => (
              <Card key={index} className="overflow-hidden">
                <Skeleton className="h-52 w-full rounded-t-lg" />
                <CardContent className="p-4">
                  <Skeleton className="h-6 w-2/3 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-2" />
                  <Skeleton className="h-8 w-1/3" />
                </CardContent>
              </Card>
            ))
          : destinations.map((destination) => (
              <Card key={destination.id} className="overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1">
                <div 
                  className="h-52 bg-cover bg-center" 
                  style={{ backgroundImage: `url(${destination.image})` }}
                >
                  <div className="w-full h-full bg-black bg-opacity-30 flex items-end p-4">
                    <Badge 
                      className={`${getSafetyColor(destination.safetyScore)} text-white px-3 py-1`}
                    >
                      Safety Score: {destination.safetyScore}/100
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-heading font-bold text-xl mb-1">{destination.name}</h3>
                  <p className="text-gray-500 mb-3">{destination.country}</p>
                  <Link href={`/destination/${destination.id}`}>
                    <span className="text-primary font-semibold hover:underline cursor-pointer">View Details →</span>
                  </Link>
                </CardContent>
              </Card>
            ))}
      </div>
      <div className="text-center mt-8">
        <Link href="/search/all">
          <span className="text-primary font-semibold hover:underline cursor-pointer">View All Destinations →</span>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedDestinations;