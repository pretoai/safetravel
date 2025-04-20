import { z } from "zod";

// Re-export forum schemas
export * from "./mocks";

// User interfaces
export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  createdAt: string;
  lastLogin?: string;
}

// User Profiles for safety preferences
export interface UserProfile {
  id: number;
  userId: number;
  gender?: string;
  ageRange?: string;
  homeCountry?: string;
  languages: string[];
  emergencyContact?: string;
  travelStyle: string;
  travelExperience: string;
  accommodationPreference?: string;
  budgetLevel?: string;
  transportPreference?: string;
  safetyPriorities: string[];
  medicalConditions: string[];
  dietaryRestrictions: string[];
  accessibilityNeeds: string[];
  notificationPreferences: Record<string, boolean>;
  privacySettings: Record<string, boolean>;
  createdAt: string;
  updatedAt?: string;
}

export const userProfileSchema = z.object({
  userId: z.number(),
  travelStyle: z.enum(["solo", "group", "family", "business"]),
  travelExperience: z.enum(["beginner", "intermediate", "experienced"]),
  gender: z.enum(["female", "male", "non-binary", "prefer_not_to_say"]).optional(),
  ageRange: z.enum(["18-24", "25-34", "35-44", "45-54", "55-64", "65+"]).optional(),
  homeCountry: z.string().optional(),
  languages: z.array(z.string()).optional(),
  emergencyContact: z.string().optional(),
  accommodationPreference: z.enum(["hotel", "hostel", "airbnb", "couchsurfing", "other"]).optional(),
  budgetLevel: z.enum(["budget", "mid-range", "luxury"]).optional(),
  transportPreference: z.enum(["public", "taxi", "rental", "walking", "other"]).optional(),
  safetyPriorities: z.array(z.string()).optional(),
  medicalConditions: z.array(z.string()).optional(),
  dietaryRestrictions: z.array(z.string()).optional(),
  accessibilityNeeds: z.array(z.string()).optional(),
  notificationPreferences: z.record(z.boolean()).optional(),
  privacySettings: z.record(z.boolean()).optional(),
});

export type UserProfileInput = z.infer<typeof userProfileSchema>;

// Destination interfaces
export interface Destination {
  id: number;
  name: string;
  country: string;
  region: string;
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
  neighborhoods: Array<{
    name: string;
    safety: number;
  }>;
}

// Accommodation interfaces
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

// Activity interfaces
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

// Saved items
export interface SavedItem {
  id: number;
  userId: number;
  itemType: string;
  itemId: number;
}

// Feedback interfaces
export interface Feedback {
  id: number;
  userId?: number;
  feedbackType: string;
  rating?: number;
  message: string;
  category?: string;
  createdAt: string;
  metadata?: Record<string, any>;
}

export const feedbackSchema = z.object({
  userId: z.number().optional(),
  rating: z.number().min(1).max(5).optional(),
  feedbackType: z.enum(["general", "bug", "feature", "data", "survey"]),
  message: z.string().min(3, "Please provide more details"),
  category: z.string().optional(),
  metadata: z.record(z.any()).optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

// Safety Alert interfaces
export interface SafetyAlert {
  id: number;
  destinationId?: number | null;
  title: string;
  content: string;
  severity: string;
  alertType: string;
  source?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  radius?: number | null;
  startTime: string;
  endTime?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const safetyAlertSchema = z.object({
  destinationId: z.number().optional().nullable(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Content must be at least 10 characters"),
  severity: z.enum(["critical", "high", "medium", "low"]),
  alertType: z.enum(["crime", "weather", "transportation", "health", "civil_unrest", "natural_disaster"]),
  source: z.string().optional().nullable(),
  latitude: z.string().optional().nullable(),
  longitude: z.string().optional().nullable(),
  radius: z.number().optional().nullable(),
  startTime: z.string(),
  endTime: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
});

export type SafetyAlertInput = z.infer<typeof safetyAlertSchema>;

// Alert History
export interface AlertHistory {
  id: number;
  userId: number;
  alertId: number;
  viewed: boolean;
  viewedAt?: string | null;
  sentVia: string[];
  createdAt: string;
}

// Safety Tip interfaces
export interface SafetyTip {
  id: number;
  userId: number;
  destinationId: number;
  category: string;
  content: string;
  isVerified: boolean;
  upvotes: number;
  downvotes: number;
  createdAt: string;
  updatedAt?: string;
}

export const safetyTipSchema = z.object({
  userId: z.number(),
  destinationId: z.number(),
  category: z.enum(["transportation", "accommodation", "street_safety", "scams", "health", "emergency", "culture", "other"]),
  content: z.string().min(10, "Content must be at least 10 characters"),
});

export type SafetyTipInput = z.infer<typeof safetyTipSchema>;

// Safety Rating interfaces
export interface SafetyRating {
  id: number;
  userId: number;
  destinationId: number;
  overallScore: number;
  streetSafety: number;
  publicTransport: number;
  touristAreas: number;
  nightSafety: number;
  localAttitude: number;
  comment?: string;
  createdAt: string;
  updatedAt?: string;
}

export const safetyRatingSchema = z.object({
  userId: z.number(),
  destinationId: z.number(),
  overallScore: z.number().min(1).max(5),
  streetSafety: z.number().min(1).max(5),
  publicTransport: z.number().min(1).max(5),
  touristAreas: z.number().min(1).max(5),
  nightSafety: z.number().min(1).max(5),
  localAttitude: z.number().min(1).max(5),
  comment: z.string().optional(),
});

export type SafetyRatingInput = z.infer<typeof safetyRatingSchema>; 