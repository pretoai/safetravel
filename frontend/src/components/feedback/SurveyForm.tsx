import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

// Define the survey form schema
const surveySchema = z.object({
  travelFrequency: z.enum(['rarely', 'occasionally', 'frequently'], {
    required_error: 'Please select how often you travel',
  }),
  travelTypes: z.array(z.string()).min(1, 'Please select at least one type of travel'),
  preferredFeatures: z.array(z.string()).min(1, 'Please select at least one feature'),
  mostImportantFactor: z.enum(['data_accuracy', 'ui_experience', 'recommendations', 'community', 'other'], {
    required_error: 'Please select what matters most to you',
  }),
  otherFactor: z.string().optional(),
  appUsage: z.enum(['planning', 'during_travel', 'both', 'other'], {
    required_error: 'Please select when you use the app most',
  }),
  appRating: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().min(1).max(5).optional()
  ),
  missingFeatures: z.string().optional(),
  extraFeedback: z.string().optional(),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
});

type SurveyFormValues = z.infer<typeof surveySchema>;

export function SurveyForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [travelTypes, setTravelTypes] = useState<string[]>([]);
  const [preferredFeatures, setPreferredFeatures] = useState<string[]>([]);

  const form = useForm<SurveyFormValues>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      travelFrequency: 'occasionally',
      travelTypes: [],
      preferredFeatures: [],
      mostImportantFactor: 'data_accuracy',
      appUsage: 'both',
      missingFeatures: '',
      extraFeedback: '',
      email: '',
    },
  });

  const handleTravelTypeChange = (value: string, checked: boolean) => {
    const updated = checked
      ? [...travelTypes, value]
      : travelTypes.filter(type => type !== value);
    
    setTravelTypes(updated);
    form.setValue('travelTypes', updated, { shouldValidate: true });
  };

  const handleFeatureChange = (value: string, checked: boolean) => {
    const updated = checked
      ? [...preferredFeatures, value]
      : preferredFeatures.filter(feature => feature !== value);
    
    setPreferredFeatures(updated);
    form.setValue('preferredFeatures', updated, { shouldValidate: true });
  };

  async function onSubmit(data: SurveyFormValues) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/surveys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit survey');
      }

      toast({
        title: 'Survey Submitted',
        description: 'Thank you for completing our survey! Your feedback is invaluable to us.',
        variant: 'default',
      });

      // Reset the form
      form.reset();
      setTravelTypes([]);
      setPreferredFeatures([]);
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: 'There was an error submitting your survey. Please try again.',
        variant: 'destructive',
      });
      console.error('Error submitting survey:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Help Us Improve Preto.ai</CardTitle>
        <CardDescription>
          Please take a few minutes to complete this survey. Your responses will help us prioritize improvements and new features.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Travel Frequency */}
          <div className="space-y-3">
            <Label>How often do you travel solo?</Label>
            <RadioGroup
              defaultValue="occasionally"
              onValueChange={(value) => form.setValue('travelFrequency', value as any)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="rarely" id="rarely" />
                <Label htmlFor="rarely">Rarely (0-1 trips per year)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="occasionally" id="occasionally" />
                <Label htmlFor="occasionally">Occasionally (2-3 trips per year)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="frequently" id="frequently" />
                <Label htmlFor="frequently">Frequently (4+ trips per year)</Label>
              </div>
            </RadioGroup>
            {form.formState.errors.travelFrequency && (
              <p className="text-sm text-red-500">{form.formState.errors.travelFrequency.message}</p>
            )}
          </div>

          {/* Travel Types */}
          <div className="space-y-3">
            <Label>What types of travel do you typically do? (Select all that apply)</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="urban" 
                  checked={travelTypes.includes('urban')}
                  onCheckedChange={(checked) => handleTravelTypeChange('urban', checked === true)}
                />
                <Label htmlFor="urban">Urban/City Exploration</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="beach" 
                  checked={travelTypes.includes('beach')}
                  onCheckedChange={(checked) => handleTravelTypeChange('beach', checked === true)}
                />
                <Label htmlFor="beach">Beach/Coastal</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="adventure" 
                  checked={travelTypes.includes('adventure')}
                  onCheckedChange={(checked) => handleTravelTypeChange('adventure', checked === true)}
                />
                <Label htmlFor="adventure">Adventure/Outdoor</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="cultural" 
                  checked={travelTypes.includes('cultural')}
                  onCheckedChange={(checked) => handleTravelTypeChange('cultural', checked === true)}
                />
                <Label htmlFor="cultural">Cultural/Historical</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="backpacking" 
                  checked={travelTypes.includes('backpacking')}
                  onCheckedChange={(checked) => handleTravelTypeChange('backpacking', checked === true)}
                />
                <Label htmlFor="backpacking">Backpacking</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="luxury" 
                  checked={travelTypes.includes('luxury')}
                  onCheckedChange={(checked) => handleTravelTypeChange('luxury', checked === true)}
                />
                <Label htmlFor="luxury">Luxury Travel</Label>
              </div>
            </div>
            {form.formState.errors.travelTypes && (
              <p className="text-sm text-red-500">{form.formState.errors.travelTypes.message}</p>
            )}
          </div>

          {/* Preferred Features */}
          <div className="space-y-3">
            <Label>Which features are most valuable to you? (Select all that apply)</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="safety_scores" 
                  checked={preferredFeatures.includes('safety_scores')}
                  onCheckedChange={(checked) => handleFeatureChange('safety_scores', checked === true)}
                />
                <Label htmlFor="safety_scores">Destination Safety Scores</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="neighborhood_info" 
                  checked={preferredFeatures.includes('neighborhood_info')}
                  onCheckedChange={(checked) => handleFeatureChange('neighborhood_info', checked === true)}
                />
                <Label htmlFor="neighborhood_info">Neighborhood Safety Details</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="accommodation_recs" 
                  checked={preferredFeatures.includes('accommodation_recs')}
                  onCheckedChange={(checked) => handleFeatureChange('accommodation_recs', checked === true)}
                />
                <Label htmlFor="accommodation_recs">Safe Accommodation Recommendations</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="activity_recs" 
                  checked={preferredFeatures.includes('activity_recs')}
                  onCheckedChange={(checked) => handleFeatureChange('activity_recs', checked === true)}
                />
                <Label htmlFor="activity_recs">Safe Activity Recommendations</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="sentiment_analysis" 
                  checked={preferredFeatures.includes('sentiment_analysis')}
                  onCheckedChange={(checked) => handleFeatureChange('sentiment_analysis', checked === true)}
                />
                <Label htmlFor="sentiment_analysis">Sentiment Analysis</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="map_view" 
                  checked={preferredFeatures.includes('map_view')}
                  onCheckedChange={(checked) => handleFeatureChange('map_view', checked === true)}
                />
                <Label htmlFor="map_view">Map View</Label>
              </div>
            </div>
            {form.formState.errors.preferredFeatures && (
              <p className="text-sm text-red-500">{form.formState.errors.preferredFeatures.message}</p>
            )}
          </div>

          {/* Most Important Factor */}
          <div className="space-y-3">
            <Label htmlFor="mostImportantFactor">What matters most to you in a travel safety app?</Label>
            <Select
              onValueChange={(value) => form.setValue('mostImportantFactor', value as any)}
              defaultValue="data_accuracy"
            >
              <SelectTrigger>
                <SelectValue placeholder="Select what's most important" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="data_accuracy">Accuracy of safety data</SelectItem>
                <SelectItem value="ui_experience">User interface and ease of use</SelectItem>
                <SelectItem value="recommendations">Quality of recommendations</SelectItem>
                <SelectItem value="community">Community insights and reviews</SelectItem>
                <SelectItem value="other">Other (please specify)</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.mostImportantFactor && (
              <p className="text-sm text-red-500">{form.formState.errors.mostImportantFactor.message}</p>
            )}
          </div>

          {/* Other Factor (conditional) */}
          {form.watch('mostImportantFactor') === 'other' && (
            <div className="space-y-2">
              <Label htmlFor="otherFactor">Please specify what's most important to you:</Label>
              <Input
                id="otherFactor"
                placeholder="What matters most to you..."
                {...form.register('otherFactor')}
              />
              {form.formState.errors.otherFactor && (
                <p className="text-sm text-red-500">{form.formState.errors.otherFactor.message}</p>
              )}
            </div>
          )}

          {/* App Usage */}
          <div className="space-y-3">
            <Label>When do you use (or plan to use) Preto.ai most?</Label>
            <RadioGroup
              defaultValue="both"
              onValueChange={(value) => form.setValue('appUsage', value as any)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="planning" id="planning" />
                <Label htmlFor="planning">When planning a trip</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="during_travel" id="during_travel" />
                <Label htmlFor="during_travel">During my travels</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="both" id="both" />
                <Label htmlFor="both">Both planning and during travel</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other_usage" />
                <Label htmlFor="other_usage">Other</Label>
              </div>
            </RadioGroup>
            {form.formState.errors.appUsage && (
              <p className="text-sm text-red-500">{form.formState.errors.appUsage.message}</p>
            )}
          </div>

          {/* App Rating */}
          <div className="space-y-2">
            <Label htmlFor="appRating">Overall rating of Preto.ai (1-5)</Label>
            <Input
              id="appRating"
              type="number"
              min={1}
              max={5}
              placeholder="Rate from 1 to 5"
              {...form.register('appRating')}
            />
            <p className="text-xs text-muted-foreground">
              1 = Needs significant improvement, 5 = Excellent
            </p>
            {form.formState.errors.appRating && (
              <p className="text-sm text-red-500">{form.formState.errors.appRating.message}</p>
            )}
          </div>

          {/* Missing Features */}
          <div className="space-y-2">
            <Label htmlFor="missingFeatures">What features would you like to see added?</Label>
            <Textarea
              id="missingFeatures"
              placeholder="Please share any features you'd like us to add..."
              className="min-h-[100px]"
              {...form.register('missingFeatures')}
            />
          </div>

          {/* Extra Feedback */}
          <div className="space-y-2">
            <Label htmlFor="extraFeedback">Any additional feedback or suggestions?</Label>
            <Textarea
              id="extraFeedback"
              placeholder="Please share any other thoughts you have about Preto.ai..."
              className="min-h-[100px]"
              {...form.register('extraFeedback')}
            />
          </div>

          {/* Email (optional) */}
          <div className="space-y-2">
            <Label htmlFor="email">Email (optional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...form.register('email')}
            />
            <p className="text-xs text-muted-foreground">
              We'll only use your email to follow up on your feedback if necessary, or to inform you about new features you requested.
            </p>
            {form.formState.errors.email && (
              <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Survey'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}