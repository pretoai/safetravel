import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, StarHalf } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { getTestimonials, Testimonial } from '@/lib/api';

// Helper function to get color classes based on the color string
const getColorClasses = (color: string) => {
  if (color === 'primary') {
    return {
      border: 'border-blue-500',
      bgLight: 'bg-blue-100',
      textDark: 'text-blue-700'
    };
  }
  if (color === 'secondary') {
    return {
      border: 'border-purple-500',
      bgLight: 'bg-purple-100',
      textDark: 'text-purple-700'
    };
  }
  // Default colors as fallback
  return {
    border: 'border-gray-400',
    bgLight: 'bg-gray-100',
    textDark: 'text-gray-700'
  };
};

const Testimonials: React.FC = () => {
  const { data: testimonials = [], isLoading, error } = useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: getTestimonials
  });

  if (error) {
    return (
      <div className="my-16">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">Traveler Stories</h2>
          <p className="text-red-600">Unable to load testimonials. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-16">
      <div className="text-center mb-10">
        <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">Traveler Stories</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Hear from solo travelers who used Preto.ai to plan their safe adventures
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="border-t-4 border-gray-200 shadow">
              <CardContent className="p-6">
                <Skeleton className="h-4 w-24 mb-4" />
                <Skeleton className="h-24 w-full mb-4" />
                <div className="flex items-center mt-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="ml-3">
                    <Skeleton className="h-4 w-32 mb-1" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          testimonials.map((testimonial) => {
            const colorClasses = getColorClasses(testimonial.color);
            
            return (
              <Card key={testimonial.id} className={`border-t-4 ${colorClasses.border} shadow hover:shadow-lg transition-shadow`}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {Array.from({ length: Math.floor(testimonial.rating) }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    {testimonial.rating % 1 > 0 && (
                      <StarHalf className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    )}
                  </div>
                  <blockquote className="text-gray-700 mb-4 italic">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center mt-4">
                    <Avatar className={`${colorClasses.bgLight} h-10 w-10`}>
                      <AvatarFallback className={`${colorClasses.bgLight} ${colorClasses.textDark}`}>
                        {testimonial.initial}
                      </AvatarFallback>
                    </Avatar>
                    <div className="ml-3">
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">Solo trip to {testimonial.destination}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Testimonials;