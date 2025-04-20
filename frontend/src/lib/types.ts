export interface Destination {
  id: number;
  name: string;
  country: string;
  region: "us" | "europe" | "india";
  image: string;
  safetyScore: number;
  walkability: number;
  publicTransport: number;
  harassmentLevel: number;
  pettyCrime: number;
  medicalAccess: number;
  description: string;
  sentimentAnalysis: {
    positive: number;
    terms: string[];
  };
  neighborhoods: {
    name: string;
    safety: number;
  }[];
}

export interface Accommodation {
  id: number;
  destinationId: number;
  name: string;
  area: string;
  priceRange: string;
  image: string;
  safetyScore: number;
  features: string[];
  description: string;
}

export interface Activity {
  id: number;
  destinationId: number;
  name: string;
  area: string;
  priceRange: string;
  image: string;
  safetyScore: number;
  features: string[];
  description: string;
}

export interface SavedItem {
  id: number;
  userId: number;
  itemType: "destination" | "accommodation" | "activity";
  itemId: number;
}

export interface Testimonial {
  id: number;
  name: string;
  initial: string;
  destination: string;
  rating: number;
  text: string;
  color: "primary" | "secondary";
}

export interface PopularDestination {
  id: number;
  name: string;
  country: string;
}
