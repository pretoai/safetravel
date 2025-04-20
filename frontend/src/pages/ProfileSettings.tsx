import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Loader2 } from 'lucide-react';

// UI Components
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

// Profile form schema for validation
const profileFormSchema = z.object({
  travelStyle: z.enum(['solo', 'group', 'family', 'business']),
  travelExperience: z.enum(['beginner', 'intermediate', 'experienced']),
  gender: z.enum(['female', 'male', 'non-binary', 'prefer_not_to_say']).optional(),
  ageRange: z.enum(['18-24', '25-34', '35-44', '45-54', '55-64', '65+']).optional(),
  homeCountry: z.string().optional(),
  languages: z.array(z.string()).optional(),
  emergencyContact: z.string().optional(),
  accommodationPreference: z.enum(['hotel', 'hostel', 'airbnb', 'couchsurfing', 'other']).optional(),
  budgetLevel: z.enum(['budget', 'mid-range', 'luxury']).optional(),
  transportPreference: z.enum(['public', 'taxi', 'rental', 'walking', 'other']).optional(),
  safetyPriorities: z.array(z.string()).optional(),
  medicalConditions: z.array(z.string()).optional(),
  dietaryRestrictions: z.array(z.string()).optional(),
  accessibilityNeeds: z.array(z.string()).optional(),
  notificationPreferences: z.record(z.boolean()).optional(),
  privacySettings: z.record(z.boolean()).optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const ProfileSettings = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [languageInput, setLanguageInput] = useState('');
  const [safetyPriorityInput, setSafetyPriorityInput] = useState('');
  const [medicalConditionInput, setMedicalConditionInput] = useState('');
  const [dietaryRestrictionInput, setDietaryRestrictionInput] = useState('');
  const [accessibilityNeedInput, setAccessibilityNeedInput] = useState('');
  
  // Default values with empty arrays for array fields
  const defaultValues: ProfileFormValues = {
    travelStyle: 'solo',
    travelExperience: 'beginner',
    gender: undefined,
    ageRange: undefined,
    homeCountry: '',
    languages: [],
    emergencyContact: '',
    accommodationPreference: undefined,
    budgetLevel: undefined,
    transportPreference: undefined,
    safetyPriorities: [],
    medicalConditions: [],
    dietaryRestrictions: [],
    accessibilityNeeds: [],
    notificationPreferences: {
      emailAlerts: true,
      safetyUpdates: true,
      marketingEmails: false
    },
    privacySettings: {
      shareLocation: false,
      shareProfile: false
    }
  };
  
  // Define the form
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues
  });
  
  // Fetch user profile if exists
  const userId = user?.id;
  const {
    data: profile,
    isLoading: isLoadingProfile,
    isError: isProfileError,
  } = useQuery({
    queryKey: ['/api/user-profiles', userId],
    queryFn: async () => {
      if (!userId) return null;
      try {
        const response = await apiRequest('GET', `/api/user-profiles/${userId}`);
        if (response.status === 404) {
          return null;
        }
        return await response.json();
      } catch (error) {
        // If 404, profile doesn't exist yet
        if ((error as any)?.status === 404) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!userId,
  });
  
  // Set form values when profile data is loaded
  useEffect(() => {
    if (profile) {
      // Reset form with profile data
      form.reset({
        travelStyle: profile.travelStyle,
        travelExperience: profile.travelExperience,
        gender: profile.gender || undefined,
        ageRange: profile.ageRange || undefined,
        homeCountry: profile.homeCountry || '',
        languages: profile.languages || [],
        emergencyContact: profile.emergencyContact || '',
        accommodationPreference: profile.accommodationPreference || undefined,
        budgetLevel: profile.budgetLevel || undefined,
        transportPreference: profile.transportPreference || undefined,
        safetyPriorities: profile.safetyPriorities || [],
        medicalConditions: profile.medicalConditions || [],
        dietaryRestrictions: profile.dietaryRestrictions || [],
        accessibilityNeeds: profile.accessibilityNeeds || [],
        notificationPreferences: profile.notificationPreferences || {
          emailAlerts: true,
          safetyUpdates: true,
          marketingEmails: false
        },
        privacySettings: profile.privacySettings || {
          shareLocation: false,
          shareProfile: false
        }
      });
    }
  }, [profile, form]);
  
  // Create profile mutation
  const createProfileMutation = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      if (!userId) throw new Error('User not authenticated');
      const response = await apiRequest('POST', '/api/user-profiles', {
        ...data,
        userId
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-profiles', userId] });
      toast({
        title: 'Profile created',
        description: 'Your safety profile has been created successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to create profile',
        description: error.message || 'Something went wrong',
        variant: 'destructive',
      });
    }
  });
  
  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      if (!userId) throw new Error('User not authenticated');
      const response = await apiRequest('PATCH', `/api/user-profiles/${userId}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-profiles', userId] });
      toast({
        title: 'Profile updated',
        description: 'Your safety profile has been updated successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to update profile',
        description: error.message || 'Something went wrong',
        variant: 'destructive',
      });
    }
  });
  
  const onSubmit = (data: ProfileFormValues) => {
    if (profile) {
      updateProfileMutation.mutate(data);
    } else {
      createProfileMutation.mutate(data);
    }
  };
  
  // Helper functions for array fields
  const addItem = (field: string, value: string, setValue: React.Dispatch<React.SetStateAction<string>>) => {
    if (!value.trim()) return;
    
    const currentArray = form.getValues(field as any) || [];
    if (!currentArray.includes(value)) {
      form.setValue(field as any, [...currentArray, value]);
    }
    setValue('');
  };
  
  const removeItem = (field: string, index: number) => {
    const currentArray = form.getValues(field as any) || [];
    form.setValue(field as any, currentArray.filter((_: string, i: number) => i !== index));
  };
  
  if (isLoadingProfile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <div className="container px-4 py-8 mx-auto max-w-5xl">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Personalized Safety Profile</CardTitle>
          <CardDescription>
            Customize your safety preferences to receive tailored recommendations and alerts.
            Your profile helps us provide you with the most relevant safety information for your travel style.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Travel Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="travelStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Travel Style</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select travel style" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="solo">Solo Traveler</SelectItem>
                            <SelectItem value="group">Group Travel</SelectItem>
                            <SelectItem value="family">Family Travel</SelectItem>
                            <SelectItem value="business">Business Travel</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          How you typically travel
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="travelExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Travel Experience</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select experience level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner (1-3 trips)</SelectItem>
                            <SelectItem value="intermediate">Intermediate (4-10 trips)</SelectItem>
                            <SelectItem value="experienced">Experienced (10+ trips)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Your travel experience level
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="accommodationPreference"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Accommodation</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value || ''}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select accommodation type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="hotel">Hotels</SelectItem>
                            <SelectItem value="hostel">Hostels</SelectItem>
                            <SelectItem value="airbnb">Airbnb/Rentals</SelectItem>
                            <SelectItem value="couchsurfing">Couchsurfing</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Your preferred accommodation type
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="budgetLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget Level</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value || ''}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="budget">Budget (Economy)</SelectItem>
                            <SelectItem value="mid-range">Mid-Range</SelectItem>
                            <SelectItem value="luxury">Luxury</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Your typical travel budget
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="transportPreference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Transportation Preference</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value || ''}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select transport preference" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="public">Public Transport</SelectItem>
                          <SelectItem value="taxi">Taxis/Rideshares</SelectItem>
                          <SelectItem value="rental">Rental Car</SelectItem>
                          <SelectItem value="walking">Walking/Biking</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        How you prefer to get around
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender (Optional)</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value || ''}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="non-binary">Non-binary</SelectItem>
                            <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Used for safety recommendations
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="ageRange"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age Range (Optional)</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value || ''}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select age range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="18-24">18-24</SelectItem>
                            <SelectItem value="25-34">25-34</SelectItem>
                            <SelectItem value="35-44">35-44</SelectItem>
                            <SelectItem value="45-54">45-54</SelectItem>
                            <SelectItem value="55-64">55-64</SelectItem>
                            <SelectItem value="65+">65+</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Used for tailored recommendations
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="homeCountry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Home Country (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your home country" {...field} />
                      </FormControl>
                      <FormDescription>
                        Helps with embassy and consulate information
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="languages"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Languages Spoken (Optional)</FormLabel>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {field.value?.map((language, index) => (
                          <div key={index} className="flex items-center bg-primary/10 rounded-md px-2 py-1">
                            <span className="mr-1">{language}</span>
                            <button 
                              type="button"
                              onClick={() => removeItem('languages', index)}
                              className="text-destructive hover:bg-destructive/10 rounded-full w-4 h-4 inline-flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Add a language" 
                          value={languageInput}
                          onChange={(e) => setLanguageInput(e.target.value)}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => addItem('languages', languageInput, setLanguageInput)}
                        >
                          Add
                        </Button>
                      </div>
                      <FormDescription>
                        Languages you speak fluently
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="emergencyContact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Emergency Contact (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Name and phone number" {...field} />
                      </FormControl>
                      <FormDescription>
                        Contact in case of emergency
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Safety Preferences</h3>
                
                <FormField
                  control={form.control}
                  name="safetyPriorities"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Safety Priorities</FormLabel>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {field.value?.map((priority, index) => (
                          <div key={index} className="flex items-center bg-primary/10 rounded-md px-2 py-1">
                            <span className="mr-1">{priority}</span>
                            <button 
                              type="button"
                              onClick={() => removeItem('safetyPriorities', index)}
                              className="text-destructive hover:bg-destructive/10 rounded-full w-4 h-4 inline-flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Add a safety priority (e.g., well-lit streets, women-only accommodations)" 
                          value={safetyPriorityInput}
                          onChange={(e) => setSafetyPriorityInput(e.target.value)}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => addItem('safetyPriorities', safetyPriorityInput, setSafetyPriorityInput)}
                        >
                          Add
                        </Button>
                      </div>
                      <FormDescription>
                        What safety features are most important to you
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="medicalConditions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medical Considerations (Optional)</FormLabel>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {field.value?.map((condition, index) => (
                          <div key={index} className="flex items-center bg-primary/10 rounded-md px-2 py-1">
                            <span className="mr-1">{condition}</span>
                            <button 
                              type="button"
                              onClick={() => removeItem('medicalConditions', index)}
                              className="text-destructive hover:bg-destructive/10 rounded-full w-4 h-4 inline-flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Add a medical condition (e.g., asthma, diabetes)" 
                          value={medicalConditionInput}
                          onChange={(e) => setMedicalConditionInput(e.target.value)}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => addItem('medicalConditions', medicalConditionInput, setMedicalConditionInput)}
                        >
                          Add
                        </Button>
                      </div>
                      <FormDescription>
                        Medical conditions to consider for recommendations
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="dietaryRestrictions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dietary Restrictions (Optional)</FormLabel>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {field.value?.map((restriction, index) => (
                          <div key={index} className="flex items-center bg-primary/10 rounded-md px-2 py-1">
                            <span className="mr-1">{restriction}</span>
                            <button 
                              type="button"
                              onClick={() => removeItem('dietaryRestrictions', index)}
                              className="text-destructive hover:bg-destructive/10 rounded-full w-4 h-4 inline-flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Add a dietary restriction (e.g., vegetarian, gluten-free)" 
                          value={dietaryRestrictionInput}
                          onChange={(e) => setDietaryRestrictionInput(e.target.value)}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => addItem('dietaryRestrictions', dietaryRestrictionInput, setDietaryRestrictionInput)}
                        >
                          Add
                        </Button>
                      </div>
                      <FormDescription>
                        Food allergies or dietary preferences
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="accessibilityNeeds"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Accessibility Needs (Optional)</FormLabel>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {field.value?.map((need, index) => (
                          <div key={index} className="flex items-center bg-primary/10 rounded-md px-2 py-1">
                            <span className="mr-1">{need}</span>
                            <button 
                              type="button"
                              onClick={() => removeItem('accessibilityNeeds', index)}
                              className="text-destructive hover:bg-destructive/10 rounded-full w-4 h-4 inline-flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Add an accessibility need (e.g., wheelchair access)" 
                          value={accessibilityNeedInput}
                          onChange={(e) => setAccessibilityNeedInput(e.target.value)}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => addItem('accessibilityNeeds', accessibilityNeedInput, setAccessibilityNeedInput)}
                        >
                          Add
                        </Button>
                      </div>
                      <FormDescription>
                        Mobility or accessibility requirements
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-6">
                <h3 className="text-lg font-medium">App Settings</h3>
                
                <FormField
                  control={form.control}
                  name="notificationPreferences.emailAlerts"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Email Safety Alerts</FormLabel>
                        <FormDescription>
                          Receive important safety alerts for your saved destinations
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="notificationPreferences.safetyUpdates"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Safety Updates</FormLabel>
                        <FormDescription>
                          Receive updates for safety information about destinations
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="notificationPreferences.marketingEmails"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Marketing Emails</FormLabel>
                        <FormDescription>
                          Receive promotional emails and special offers
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                
                <Separator className="my-4" />
                
                <FormField
                  control={form.control}
                  name="privacySettings.shareLocation"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Share Location Data</FormLabel>
                        <FormDescription>
                          Allow us to use your location for better recommendations
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="privacySettings.shareProfile"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Share Profile Information</FormLabel>
                        <FormDescription>
                          Share your profile with verified community members
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full md:w-auto"
                disabled={createProfileMutation.isPending || updateProfileMutation.isPending}
              >
                {createProfileMutation.isPending || updateProfileMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {profile ? "Updating Profile..." : "Creating Profile..."}
                  </>
                ) : (
                  profile ? "Update Profile" : "Create Profile"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col items-start">
          <p className="text-muted-foreground text-sm">
            Your profile data is securely stored and used only to provide you with personalized safety information.
            You can update or delete your profile at any time.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ProfileSettings;