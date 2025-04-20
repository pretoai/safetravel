import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { MapPin, Home, Search } from 'lucide-react';

export default function NotFound() {
  const [location, setLocation] = useLocation();
  
  // Log non-existent route for analytics
  useEffect(() => {
    console.log(`User tried to access non-existent route: ${location}`);
  }, [location]);

  return (
    <div className="container mx-auto flex flex-col items-center justify-center px-4 py-16 text-center min-h-[80vh]">
      <div className="bg-gradient-to-r from-[#8a2be2]/20 to-[#20B2AA]/20 w-24 h-24 rounded-full flex items-center justify-center mb-6">
        <MapPin className="h-10 w-10 text-primary" />
      </div>
      
      <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
      
      <p className="text-lg text-muted-foreground max-w-md mb-8">
        Oops! It seems you've ventured a bit too far off the map. 
        This page doesn't exist or may have been moved.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          onClick={() => setLocation('/')}
          className="flex items-center justify-center"
        >
          <Home className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
        
        <Button 
          variant="outline"
          onClick={() => setLocation('/search/all')}
          className="flex items-center justify-center"
        >
          <Search className="h-4 w-4 mr-2" />
          Explore Destinations
        </Button>
      </div>
      
      <div className="mt-12 max-w-md">
        <h2 className="text-xl font-semibold mb-3">Looking for something specific?</h2>
        <p className="text-muted-foreground">
          If you're trying to find information on a particular destination, 
          try using the search feature or browsing our destination categories.
        </p>
      </div>
    </div>
  );
}