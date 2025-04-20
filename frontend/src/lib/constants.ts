import { Destination, Testimonial, PopularDestination } from './types';

export const POPULAR_DESTINATIONS: PopularDestination[] = [
  { id: 1, name: 'New York', country: 'United States' },
  { id: 2, name: 'Paris', country: 'France' },
  { id: 3, name: 'Barcelona', country: 'Spain' },
  { id: 4, name: 'San Francisco', country: 'United States' },
  { id: 5, name: 'Mumbai', country: 'India' },
  { id: 6, name: 'Delhi', country: 'India' },
  { id: 7, name: 'Rome', country: 'Italy' },
  { id: 8, name: 'Chicago', country: 'United States' },
  { id: 9, name: 'Jaipur', country: 'India' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah J.',
    initial: 'S',
    destination: 'Paris',
    rating: 5,
    text: 'Preto.ai gave me the confidence to explore Paris on my own. The safety insights were spot-on and helped me avoid tourist traps.',
    color: 'primary'
  },
  {
    id: 2,
    name: 'Leah T.',
    initial: 'L',
    destination: 'Mumbai',
    rating: 4.5,
    text: 'As a first-time traveler to India, Preto.ai\'s recommendations were invaluable. I felt prepared and well-informed throughout my journey.',
    color: 'secondary'
  },
  {
    id: 3,
    name: 'Maya R.',
    initial: 'M',
    destination: 'New York',
    rating: 5,
    text: 'The safety score feature helped me choose accommodations in the right neighborhoods. I\'ll never travel without checking Preto.ai first!',
    color: 'primary'
  }
];

export const SAFETY_INDICATORS = [
  {
    key: 'walkability',
    label: 'Walkability',
    icon: 'fa-walking',
  },
  {
    key: 'publicTransport',
    label: 'Public Transport',
    icon: 'fa-subway',
  },
  {
    key: 'harassmentLevel',
    label: 'Harassment Level',
    icon: 'fa-user-shield',
  },
  {
    key: 'pettyCrime',
    label: 'Petty Crime',
    icon: 'fa-shield-alt',
  },
  {
    key: 'medicalAccess',
    label: 'Medical Access',
    icon: 'fa-hospital',
  }
];

export const getSafetyColor = (score: number): string => {
  if (score >= 80) return 'success';
  if (score >= 60) return 'warning';
  return 'danger';
};

export const getSafetyText = (score: number): string => {
  if (score >= 80) return 'High';
  if (score >= 60) return 'Medium';
  return 'Low';
};
