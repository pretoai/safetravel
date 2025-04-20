import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  Search, Filter, SlidersHorizontal, MapPin, Calendar, 
  Clock, X, ChevronDown, ChevronUp, Save, History, 
  Star, AlertTriangle, Building, Car, Users, CircleDashed, 
  CheckCircle2, ThumbsUp, Flag, Plus, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface AdvancedSearchProps {
  onSearch: (query: SearchQuery) => void;
  savedSearches?: SavedSearch[];
  recentSearches?: SearchQuery[];
  initialQuery?: Partial<SearchQuery>;
  compact?: boolean;
  className?: string;
}

export interface SearchQuery {
  searchTerm: string;
  destination?: string;
  region?: string;
  country?: string;
  safetyScoreMin?: number;
  categories?: string[];
  sortOrder?: 'safety' | 'relevance' | 'popularity' | 'recent';
  includeTypes?: ('destinations' | 'accommodations' | 'activities' | 'tips' | 'forums')[];
  dateRange?: {
    from?: string;
    to?: string;
  };
  safetyFilters?: {
    walkability?: number;
    publicTransport?: number;
    nightSafety?: number;
  };
  travelPreferences?: {
    soloTravel?: boolean;
    budgetLevel?: 'budget' | 'moderate' | 'luxury';
    stayLength?: 'short' | 'medium' | 'long';
  };
}

export interface SavedSearch {
  id: string;
  name: string;
  query: SearchQuery;
  createdAt: string;
}

export default function AdvancedSearch({ 
  onSearch,
  savedSearches = [],
  recentSearches = [],
  initialQuery,
  compact = false,
  className 
}: AdvancedSearchProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<number>(0);
  const [showSavedSearches, setShowSavedSearches] = useState(false);
  const [selectedSavedSearch, setSelectedSavedSearch] = useState<string | null>(null);
  
  // Form state
  const { register, handleSubmit, setValue, watch, reset } = useForm<SearchQuery>({
    defaultValues: {
      searchTerm: '',
      destination: '',
      region: '',
      country: '',
      safetyScoreMin: 0,
      categories: [],
      sortOrder: 'safety',
      includeTypes: ['destinations', 'accommodations', 'activities'],
      ...initialQuery
    }
  });
  
  // Watch form values for UI updates
  const watchedValues = watch();
  
  // Submit search
  const submitSearch = (data: SearchQuery) => {
    onSearch(data);
    
    // Count active filters for UI feedback
    countActiveFilters(data);
    
    // Toggle off the filters panel in compact mode after search
    if (compact) {
      setShowFilters(false);
    }
  };
  
  // Count active filters
  const countActiveFilters = (data: SearchQuery) => {
    let count = 0;
    
    if (data.destination) count++;
    if (data.region) count++;
    if (data.country) count++;
    if (data.safetyScoreMin && data.safetyScoreMin > 0) count++;
    if (data.categories && data.categories.length > 0) count++;
    if (data.sortOrder && data.sortOrder !== 'relevance') count++;
    if (data.includeTypes && data.includeTypes.length < 5) count++;
    if (data.dateRange && (data.dateRange.from || data.dateRange.to)) count++;
    if (data.safetyFilters && (
      (data.safetyFilters.walkability && data.safetyFilters.walkability > 0) || 
      (data.safetyFilters.publicTransport && data.safetyFilters.publicTransport > 0) || 
      (data.safetyFilters.nightSafety && data.safetyFilters.nightSafety > 0)
    )) count++;
    if (data.travelPreferences && (
      data.travelPreferences.soloTravel || 
      data.travelPreferences.budgetLevel || 
      data.travelPreferences.stayLength
    )) count++;
    
    setActiveFilters(count);
  };
  
  // Update form from a saved search
  const applySavedSearch = (searchId: string) => {
    const savedSearch = savedSearches.find(search => search.id === searchId);
    if (savedSearch) {
      // Reset the form with saved search values
      reset(savedSearch.query);
      setSelectedSavedSearch(searchId);
      
      toast({
        title: "Saved search applied",
        description: `Using search criteria from: ${savedSearch.name}`,
      });
      
      // Count active filters
      countActiveFilters(savedSearch.query);
    }
  };
  
  // Apply a recent search
  const applyRecentSearch = (index: number) => {
    if (recentSearches[index]) {
      reset(recentSearches[index]);
      setSelectedSavedSearch(null);
      
      toast({
        title: "Recent search applied",
        description: "Using your previous search criteria",
      });
      
      // Count active filters
      countActiveFilters(recentSearches[index]);
    }
  };
  
  // Reset all filters
  const resetFilters = () => {
    reset({
      searchTerm: watchedValues.searchTerm,
      sortOrder: 'safety',
      includeTypes: ['destinations', 'accommodations', 'activities']
    });
    setSelectedSavedSearch(null);
    setActiveFilters(0);
    
    toast({
      title: "Filters reset",
      description: "All search filters have been cleared",
    });
  };
  
  // Save current search (would connect to backend in real app)
  const saveCurrentSearch = () => {
    toast({
      title: "Search saved",
      description: "Your search criteria has been saved for future use",
    });
  };
  
  // Category options for filter
  const categoryOptions = [
    { value: 'popular', label: 'Popular Destinations' },
    { value: 'trending', label: 'Trending Now' },
    { value: 'hidden-gems', label: 'Hidden Gems' },
    { value: 'family-friendly', label: 'Family Friendly' },
    { value: 'nightlife', label: 'Nightlife' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'outdoor', label: 'Outdoor Activities' },
    { value: 'beach', label: 'Beaches' },
    { value: 'cultural', label: 'Cultural Sites' },
    { value: 'historical', label: 'Historical Places' },
  ];
  
  // Region options for filter
  const regionOptions = [
    { value: 'europe', label: 'Europe' },
    { value: 'asia', label: 'Asia' },
    { value: 'north-america', label: 'North America' },
    { value: 'south-america', label: 'South America' },
    { value: 'africa', label: 'Africa' },
    { value: 'oceania', label: 'Oceania' },
  ];
  
  // Basic search bar (always visible)
  const BasicSearchBar = () => (
    <div className="flex w-full max-w-3xl">
      <form 
        className="flex flex-col sm:flex-row w-full gap-2"
        onSubmit={handleSubmit(submitSearch)}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search for destinations, accommodations, activities..."
            className="pl-9 pr-24"
            {...register('searchTerm')}
          />
          
          {watchedValues.searchTerm && (
            <button
              type="button"
              className="absolute right-14 top-3 text-gray-400 hover:text-gray-600"
              onClick={() => {
                setValue('searchTerm', '');
              }}
            >
              <X className="h-4 w-4" />
            </button>
          )}
          
          <div className="absolute right-2 top-2">
            <Button 
              variant="ghost" 
              size="icon" 
              type="button"
              className={`h-7 w-7 ${activeFilters > 0 ? 'text-primary' : 'text-gray-500'}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {activeFilters > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center">
                  {activeFilters}
                </Badge>
              )}
            </Button>
          </div>
        </div>
        
        <Button type="submit" className={cn(compact ? 'w-full sm:w-auto' : '')}>
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </form>
    </div>
  );
  
  // Saved searches popover
  const SavedSearchesPopover = () => (
    <Popover open={showSavedSearches} onOpenChange={setShowSavedSearches}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="ml-auto">
          <History className="h-4 w-4 mr-2" />
          Saved & Recent
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="space-y-3">
          {savedSearches.length > 0 && (
            <>
              <h3 className="font-medium text-sm">Saved Searches</h3>
              <div className="space-y-1">
                {savedSearches.map((search) => (
                  <div 
                    key={search.id}
                    className={`flex items-center justify-between p-2 rounded cursor-pointer hover:bg-gray-50 ${
                      selectedSavedSearch === search.id ? 'bg-primary/10 border border-primary/30' : 'border'
                    }`}
                    onClick={() => applySavedSearch(search.id)}
                  >
                    <div>
                      <div className="font-medium text-sm">{search.name}</div>
                      <div className="text-xs text-gray-500">
                        {search.query.searchTerm || 'No search term'} 
                        {search.query.destination && ` • ${search.query.destination}`}
                      </div>
                    </div>
                    
                    {selectedSavedSearch === search.id && (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    )}
                  </div>
                ))}
              </div>
              
              <Separator />
            </>
          )}
          
          {recentSearches.length > 0 && (
            <>
              <h3 className="font-medium text-sm">Recent Searches</h3>
              <div className="space-y-1">
                {recentSearches.slice(0, 3).map((search, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-2 rounded border cursor-pointer hover:bg-gray-50"
                    onClick={() => applyRecentSearch(index)}
                  >
                    <div>
                      <div className="font-medium text-sm">{search.searchTerm || 'No search term'}</div>
                      <div className="text-xs text-gray-500">
                        {search.destination && (
                          <span className="inline-flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {search.destination}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
          
          {savedSearches.length === 0 && recentSearches.length === 0 && (
            <div className="text-center py-3 text-gray-500">
              <History className="h-10 w-10 mx-auto text-gray-300 mb-2" />
              <p className="text-sm">No saved or recent searches</p>
              <p className="text-xs mt-1">Your searches will appear here</p>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
  
  // Full advanced search component
  return (
    <div className={className}>
      <Card className={cn("shadow-sm", compact ? "p-0 border-0 shadow-none" : "")}>
        {!compact && (
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Advanced Search</CardTitle>
                <CardDescription>
                  Find destinations and safety information
                </CardDescription>
              </div>
              <SavedSearchesPopover />
            </div>
          </CardHeader>
        )}
        
        <CardContent className={cn(compact ? "p-0" : "pt-2")}>
          <div className="space-y-3">
            {/* Basic search bar - always visible */}
            <BasicSearchBar />
            
            {/* Advanced filters - toggleable */}
            {showFilters && (
              <div className={compact ? "border rounded-lg p-3 mt-3" : ""}>
                <form onSubmit={handleSubmit(submitSearch)}>
                  <div className="space-y-4">
                    {/* Location Filters */}
                    <Collapsible defaultOpen={!compact}>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium flex items-center">
                          <MapPin className="h-4 w-4 mr-2 text-primary" />
                          Location Filters
                        </h3>
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </CollapsibleTrigger>
                      </div>
                      
                      <CollapsibleContent className="space-y-3 pt-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          <div>
                            <Label htmlFor="destination" className="text-xs font-medium mb-1 block">
                              Destination
                            </Label>
                            <Input 
                              id="destination" 
                              placeholder="City or place name"
                              {...register('destination')}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="region" className="text-xs font-medium mb-1 block">
                              Region
                            </Label>
                            <Select 
                              onValueChange={(value) => setValue('region', value)}
                              value={watchedValues.region}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select region" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="">Any Region</SelectItem>
                                {regionOptions.map(option => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="country" className="text-xs font-medium mb-1 block">
                              Country
                            </Label>
                            <Input 
                              id="country" 
                              placeholder="Country name"
                              {...register('country')}
                            />
                          </div>
                        </div>
                        
                        {/* Safety Score Slider */}
                        <div className="space-y-1 pt-1">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="safety-score" className="text-xs font-medium">
                              Minimum Safety Score
                            </Label>
                            <span className="text-xs font-medium">
                              {watchedValues.safetyScoreMin || 0}+
                            </span>
                          </div>
                          <Slider
                            id="safety-score"
                            min={0}
                            max={100}
                            step={5}
                            value={[watchedValues.safetyScoreMin || 0]}
                            onValueChange={(value) => setValue('safetyScoreMin', value[0])}
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Any</span>
                            <span>Moderate</span>
                            <span>Very Safe</span>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                    
                    {/* Specific Safety Criteria */}
                    <Collapsible>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium flex items-center">
                          <AlertTriangle className="h-4 w-4 mr-2 text-primary" />
                          Safety Criteria
                        </h3>
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </CollapsibleTrigger>
                      </div>
                      
                      <CollapsibleContent className="space-y-3 pt-2">
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <Label htmlFor="walkability" className="text-xs font-medium flex items-center justify-between">
                              <span>Walkability</span>
                              <span>{watchedValues.safetyFilters?.walkability || 0}+</span>
                            </Label>
                            <Slider
                              id="walkability"
                              min={0}
                              max={100}
                              step={10}
                              value={[watchedValues.safetyFilters?.walkability || 0]}
                              onValueChange={(value) => setValue('safetyFilters.walkability', value[0])}
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <Label htmlFor="public-transport" className="text-xs font-medium flex items-center justify-between">
                              <span>Public Transport</span>
                              <span>{watchedValues.safetyFilters?.publicTransport || 0}+</span>
                            </Label>
                            <Slider
                              id="public-transport"
                              min={0}
                              max={100}
                              step={10}
                              value={[watchedValues.safetyFilters?.publicTransport || 0]}
                              onValueChange={(value) => setValue('safetyFilters.publicTransport', value[0])}
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <Label htmlFor="night-safety" className="text-xs font-medium flex items-center justify-between">
                              <span>Night Safety</span>
                              <span>{watchedValues.safetyFilters?.nightSafety || 0}+</span>
                            </Label>
                            <Slider
                              id="night-safety"
                              min={0}
                              max={100}
                              step={10}
                              value={[watchedValues.safetyFilters?.nightSafety || 0]}
                              onValueChange={(value) => setValue('safetyFilters.nightSafety', value[0])}
                            />
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="solo-travel"
                            checked={watchedValues.travelPreferences?.soloTravel}
                            onCheckedChange={(checked) => {
                              setValue('travelPreferences.soloTravel', !!checked);
                            }}
                          />
                          <Label htmlFor="solo-travel" className="text-sm">
                            Optimized for solo female travelers
                          </Label>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                    
                    {/* Category & Type Filters */}
                    <Collapsible>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium flex items-center">
                          <Filter className="h-4 w-4 mr-2 text-primary" />
                          Categories & Content Types
                        </h3>
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </CollapsibleTrigger>
                      </div>
                      
                      <CollapsibleContent className="space-y-3 pt-2">
                        <div>
                          <Label className="text-xs font-medium mb-1 block">
                            Categories
                          </Label>
                          <div className="flex flex-wrap gap-1 pt-1">
                            {categoryOptions.map(category => {
                              const isSelected = watchedValues.categories?.includes(category.value);
                              return (
                                <Badge 
                                  key={category.value}
                                  variant={isSelected ? "default" : "outline"}
                                  className="cursor-pointer"
                                  onClick={() => {
                                    const current = watchedValues.categories || [];
                                    if (isSelected) {
                                      setValue('categories', current.filter(c => c !== category.value));
                                    } else {
                                      setValue('categories', [...current, category.value]);
                                    }
                                  }}
                                >
                                  {category.label}
                                  {isSelected && <X className="h-3 w-3 ml-1" />}
                                </Badge>
                              );
                            })}
                          </div>
                        </div>
                        
                        <div className="space-y-1 pt-1">
                          <Label className="text-xs font-medium mb-1 block">
                            Include Content Types
                          </Label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-1 pt-1">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="include-destinations"
                                checked={watchedValues.includeTypes?.includes('destinations')}
                                onCheckedChange={(checked) => {
                                  const current = watchedValues.includeTypes || [];
                                  if (checked) {
                                    if (!current.includes('destinations')) {
                                      setValue('includeTypes', [...current, 'destinations']);
                                    }
                                  } else {
                                    setValue('includeTypes', current.filter(t => t !== 'destinations'));
                                  }
                                }}
                              />
                              <Label htmlFor="include-destinations" className="text-sm">
                                <MapPin className="h-3 w-3 inline mr-1" />
                                Destinations
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="include-accommodations"
                                checked={watchedValues.includeTypes?.includes('accommodations')}
                                onCheckedChange={(checked) => {
                                  const current = watchedValues.includeTypes || [];
                                  if (checked) {
                                    if (!current.includes('accommodations')) {
                                      setValue('includeTypes', [...current, 'accommodations']);
                                    }
                                  } else {
                                    setValue('includeTypes', current.filter(t => t !== 'accommodations'));
                                  }
                                }}
                              />
                              <Label htmlFor="include-accommodations" className="text-sm">
                                <Building className="h-3 w-3 inline mr-1" />
                                Accommodations
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="include-activities"
                                checked={watchedValues.includeTypes?.includes('activities')}
                                onCheckedChange={(checked) => {
                                  const current = watchedValues.includeTypes || [];
                                  if (checked) {
                                    if (!current.includes('activities')) {
                                      setValue('includeTypes', [...current, 'activities']);
                                    }
                                  } else {
                                    setValue('includeTypes', current.filter(t => t !== 'activities'));
                                  }
                                }}
                              />
                              <Label htmlFor="include-activities" className="text-sm">
                                <CircleDashed className="h-3 w-3 inline mr-1" />
                                Activities
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="include-tips"
                                checked={watchedValues.includeTypes?.includes('tips')}
                                onCheckedChange={(checked) => {
                                  const current = watchedValues.includeTypes || [];
                                  if (checked) {
                                    if (!current.includes('tips')) {
                                      setValue('includeTypes', [...current, 'tips']);
                                    }
                                  } else {
                                    setValue('includeTypes', current.filter(t => t !== 'tips'));
                                  }
                                }}
                              />
                              <Label htmlFor="include-tips" className="text-sm">
                                <ThumbsUp className="h-3 w-3 inline mr-1" />
                                Safety Tips
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="include-forums"
                                checked={watchedValues.includeTypes?.includes('forums')}
                                onCheckedChange={(checked) => {
                                  const current = watchedValues.includeTypes || [];
                                  if (checked) {
                                    if (!current.includes('forums')) {
                                      setValue('includeTypes', [...current, 'forums']);
                                    }
                                  } else {
                                    setValue('includeTypes', current.filter(t => t !== 'forums'));
                                  }
                                }}
                              />
                              <Label htmlFor="include-forums" className="text-sm">
                                <Users className="h-3 w-3 inline mr-1" />
                                Forum Posts
                              </Label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-1 pt-1">
                          <Label className="text-xs font-medium mb-1 block">
                            Sort Results By
                          </Label>
                          <RadioGroup 
                            onValueChange={(value) => setValue('sortOrder', value as any)}
                            value={watchedValues.sortOrder}
                            className="flex flex-wrap gap-2 pt-1"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="safety" id="sort-safety" />
                              <Label htmlFor="sort-safety" className="text-sm">
                                <Shield className="h-3 w-3 inline mr-1" />
                                Safety Score
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="relevance" id="sort-relevance" />
                              <Label htmlFor="sort-relevance" className="text-sm">
                                <Search className="h-3 w-3 inline mr-1" />
                                Relevance
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="popularity" id="sort-popularity" />
                              <Label htmlFor="sort-popularity" className="text-sm">
                                <Star className="h-3 w-3 inline mr-1" />
                                Popularity
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="recent" id="sort-recent" />
                              <Label htmlFor="sort-recent" className="text-sm">
                                <Clock className="h-3 w-3 inline mr-1" />
                                Most Recent
                              </Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                    
                    {/* Trip Planning Filters */}
                    <Collapsible>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-primary" />
                          Trip Planning
                        </h3>
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </CollapsibleTrigger>
                      </div>
                      
                      <CollapsibleContent className="space-y-3 pt-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          <div>
                            <Label htmlFor="date-from" className="text-xs font-medium mb-1 block">
                              From Date
                            </Label>
                            <Input 
                              id="date-from" 
                              type="date"
                              {...register('dateRange.from')}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="date-to" className="text-xs font-medium mb-1 block">
                              To Date
                            </Label>
                            <Input 
                              id="date-to" 
                              type="date"
                              {...register('dateRange.to')}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label className="text-xs font-medium mb-1 block">
                            Budget Level
                          </Label>
                          <ToggleGroup 
                            type="single"
                            value={watchedValues.travelPreferences?.budgetLevel}
                            onValueChange={(value) => {
                              if (value) {
                                setValue('travelPreferences.budgetLevel', value as any);
                              }
                            }}
                            className="justify-start"
                          >
                            <ToggleGroupItem value="budget">Budget</ToggleGroupItem>
                            <ToggleGroupItem value="moderate">Moderate</ToggleGroupItem>
                            <ToggleGroupItem value="luxury">Luxury</ToggleGroupItem>
                          </ToggleGroup>
                        </div>
                        
                        <div>
                          <Label className="text-xs font-medium mb-1 block">
                            Stay Length
                          </Label>
                          <ToggleGroup 
                            type="single"
                            value={watchedValues.travelPreferences?.stayLength}
                            onValueChange={(value) => {
                              if (value) {
                                setValue('travelPreferences.stayLength', value as any);
                              }
                            }}
                            className="justify-start"
                          >
                            <ToggleGroupItem value="short">Short (1-3 days)</ToggleGroupItem>
                            <ToggleGroupItem value="medium">Medium (4-7 days)</ToggleGroupItem>
                            <ToggleGroupItem value="long">Long (8+ days)</ToggleGroupItem>
                          </ToggleGroup>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                    
                    {/* Action buttons for form */}
                    <div className="flex justify-between pt-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={resetFilters}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Reset Filters
                      </Button>
                      
                      <div className="flex gap-2">
                        <Button 
                          type="button" 
                          variant="outline" 
                          size="sm"
                          onClick={saveCurrentSearch}
                        >
                          <Save className="h-4 w-4 mr-1" />
                          Save Search
                        </Button>
                        
                        <Button type="submit" size="sm">
                          <Search className="h-4 w-4 mr-1" />
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            )}
            
            {/* Selected filters summary - only show when filters are active but collapsed */}
            {!showFilters && activeFilters > 0 && (
              <div className="flex flex-wrap items-center gap-1 pt-1">
                <span className="text-xs text-gray-500">Filters:</span>
                
                {watchedValues.destination && (
                  <Badge variant="outline" className="text-xs bg-primary/10 text-sm">
                    <MapPin className="h-3 w-3 mr-1" />
                    {watchedValues.destination}
                  </Badge>
                )}
                
                {watchedValues.region && (
                  <Badge variant="outline" className="text-xs bg-primary/10 text-sm">
                    {regionOptions.find(r => r.value === watchedValues.region)?.label || watchedValues.region}
                  </Badge>
                )}
                
                {(watchedValues.safetyScoreMin || 0) > 0 && (
                  <Badge variant="outline" className="text-xs bg-primary/10 text-sm">
                    <Shield className="h-3 w-3 mr-1" />
                    {watchedValues.safetyScoreMin}+ Safety
                  </Badge>
                )}
                
                {watchedValues.categories && watchedValues.categories.length > 0 && (
                  <Badge variant="outline" className="text-xs bg-primary/10 text-sm">
                    {watchedValues.categories.length} categories
                  </Badge>
                )}
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 text-xs ml-auto"
                  onClick={() => setShowFilters(true)}
                >
                  Show All
                </Button>
              </div>
            )}
          </div>
        </CardContent>
        
        {!compact && (
          <CardFooter className="border-t pt-4 flex justify-between">
            <div className="text-xs text-gray-500">
              {activeFilters > 0 ? (
                <span>{activeFilters} active filter{activeFilters !== 1 ? 's' : ''}</span>
              ) : (
                <span>No filters applied</span>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={resetFilters}
              >
                <X className="h-4 w-4 mr-1" />
                Reset
              </Button>
              
              <Button 
                size="sm"
                onClick={handleSubmit(submitSearch)}
              >
                <Search className="h-4 w-4 mr-1" />
                Search
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}