import axios from 'axios';

export interface SearchLocation {
  id: number;
  name: string;
  country: string;
  region: string;
  safetyScore: number;
  image: string;
}

export interface PopularDestination {
  id: number;
  name: string;
  country: string;
}

export interface Testimonial {
  id: number;
  name: string;
  initial: string;
  destination: string;
  rating: number;
  text: string;
  color: string;
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  safetyScore: number;
}

/**
 * Search locations by query string
 */
export const searchLocations = async (query: string): Promise<SearchLocation[]> => {
  try {
    const { data } = await axios.get(`/api/locations/search/?q=${encodeURIComponent(query)}`);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error searching locations:', error);
    return [];
  }
};

/**
 * Get popular destinations
 */
export const getPopularDestinations = async (): Promise<PopularDestination[]> => {
  try {
    const { data } = await axios.get('/api/locations/popular/');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching popular destinations:', error);
    return [];
  }
};

/**
 * Get featured destinations
 */
export const getFeaturedDestinations = async (): Promise<Destination[]> => {
  try {
    const { data } = await axios.get('/api/locations/featured/');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching featured destinations:', error);
    return [];
  }
};

/**
 * Get testimonials
 */
export const getTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const { data } = await axios.get('/api/core/testimonials/');
    // Handle paginated response with results field
    return data.results && Array.isArray(data.results) ? data.results : [];
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
}; 