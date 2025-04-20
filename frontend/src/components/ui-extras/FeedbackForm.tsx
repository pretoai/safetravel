import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MessageSquare, Send, ThumbsUp, ThumbsDown, Star, HelpCircle, 
  AlertCircle, CheckCircle2, User, Mail, Smile, Frown, 
  Meh, CheckSquare, Calendar, BarChart, Flag, Info, 
  Loader2, BellRing
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Define the form schema with zod
const feedbackFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }).optional(),
  email: z.string().email({ message: "Please enter a valid email address" }).optional(),
  feedbackType: z.enum(["general", "bug", "feature", "safety", "other"], {
    required_error: "Please select a feedback type",
  }),
  satisfaction: z.enum(["very-satisfied", "satisfied", "neutral", "unsatisfied", "very-unsatisfied"], {
    required_error: "Please rate your satisfaction",
  }),
  message: z.string().min(10, { message: "Feedback must be at least 10 characters" }),
  pageUrl: z.string().optional(),
  deviceInfo: z.string().optional(),
  contactConsent: z.boolean().optional(),
  anonymousFeedback: z.boolean().optional(),
  urgency: z.enum(["low", "medium", "high", "critical"]).optional(),
});

type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;

interface FeedbackFormProps {
  onSubmit: (data: FeedbackFormValues) => void;
  isLoading?: boolean;
  initialValues?: Partial<FeedbackFormValues>;
  currentPageUrl?: string;
  variant?: 'full' | 'compact' | 'survey';
  feedbackTypes?: { value: string; label: string }[];
  className?: string;
}

export default function FeedbackForm({ 
  onSubmit,
  isLoading = false,
  initialValues,
  currentPageUrl = window.location.href,
  variant = 'full',
  feedbackTypes,
  className
}: FeedbackFormProps) {
  const [step, setStep] = useState(1);
  const [isAnonymous, setIsAnonymous] = useState(false);
  
  // Get device info for bug reports
  const deviceInfo = `${navigator.userAgent} | ${navigator.language} | ${window.innerWidth}x${window.innerHeight}`;
  
  // Use react-hook-form with zod validation
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      name: '',
      email: '',
      feedbackType: 'general',
      satisfaction: 'neutral',
      message: '',
      pageUrl: currentPageUrl,
      deviceInfo: deviceInfo,
      contactConsent: false,
      anonymousFeedback: false,
      urgency: 'medium',
      ...initialValues
    }
  });
  
  // Watch for form value changes
  const watchFeedbackType = form.watch('feedbackType');
  const watchAnonymousFeedback = form.watch('anonymousFeedback');
  
  // Handle form submission
  const handleSubmitForm = (data: FeedbackFormValues) => {
    onSubmit(data);
    
    toast({
      title: "Feedback submitted",
      description: "Thank you for your feedback! We appreciate your input.",
    });
    
    // Reset form after submission
    form.reset();
    setStep(1);
  };
  
  // Update anonymous feedback state
  React.useEffect(() => {
    setIsAnonymous(watchAnonymousFeedback || false);
  }, [watchAnonymousFeedback]);
  
  // Default feedback types
  const defaultFeedbackTypes = [
    { value: 'general', label: 'General Feedback' },
    { value: 'bug', label: 'Report a Bug' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'safety', label: 'Safety Concern' },
    { value: 'other', label: 'Other' }
  ];
  
  // Use provided feedback types or default
  const feedbackTypeOptions = feedbackTypes || defaultFeedbackTypes;
  
  // Get icon for feedback type
  const getFeedbackTypeIcon = (type: string) => {
    switch (type) {
      case 'general':
        return <MessageSquare className="h-4 w-4" />;
      case 'bug':
        return <AlertCircle className="h-4 w-4" />;
      case 'feature':
        return <Star className="h-4 w-4" />;
      case 'safety':
        return <Flag className="h-4 w-4" />;
      default:
        return <HelpCircle className="h-4 w-4" />;
    }
  };
  
  // Get emoji for satisfaction rating
  const getSatisfactionEmoji = (rating: string) => {
    switch (rating) {
      case 'very-satisfied':
        return <Smile className="h-6 w-6 text-green-500" />;
      case 'satisfied':
        return <Smile className="h-6 w-6 text-green-400" />;
      case 'neutral':
        return <Meh className="h-6 w-6 text-amber-400" />;
      case 'unsatisfied':
        return <Frown className="h-6 w-6 text-red-400" />;
      case 'very-unsatisfied':
        return <Frown className="h-6 w-6 text-red-500" />;
      default:
        return <Meh className="h-6 w-6 text-amber-400" />;
    }
  };
  
  // Get color for satisfaction rating
  const getSatisfactionColor = (rating: string) => {
    switch (rating) {
      case 'very-satisfied':
        return 'bg-green-500';
      case 'satisfied':
        return 'bg-green-400';
      case 'neutral':
        return 'bg-amber-400';
      case 'unsatisfied':
        return 'bg-red-400';
      case 'very-unsatisfied':
        return 'bg-red-500';
      default:
        return 'bg-amber-400';
    }
  };
  
  // Full feedback form
  const FullFeedbackForm = () => (
    <form onSubmit={form.handleSubmit(handleSubmitForm)}>
      <div className="space-y-4">
        {/* Feedback type selection */}
        <div className="space-y-2">
          <Label>What type of feedback would you like to share? <span className="text-red-500">*</span></Label>
          <RadioGroup 
            onValueChange={(value) => form.setValue('feedbackType', value as any)}
            value={form.getValues().feedbackType}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2"
          >
            {feedbackTypeOptions.map((type) => (
              <div key={type.value} className={`flex items-center space-x-2 rounded-md border p-3 cursor-pointer ${
                form.getValues().feedbackType === type.value ? 'bg-primary/10 border-primary' : ''
              }`}>
                <RadioGroupItem value={type.value} id={`type-${type.value}`} />
                <Label 
                  htmlFor={`type-${type.value}`} 
                  className="flex items-center cursor-pointer flex-1"
                >
                  {getFeedbackTypeIcon(type.value)}
                  <span className="ml-2">{type.label}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
          {form.formState.errors.feedbackType && (
            <p className="text-red-500 text-xs">{form.formState.errors.feedbackType.message}</p>
          )}
        </div>
        
        {/* Satisfaction rating */}
        <div className="space-y-2">
          <Label>How would you rate your experience? <span className="text-red-500">*</span></Label>
          <RadioGroup 
            onValueChange={(value) => form.setValue('satisfaction', value as any)}
            value={form.getValues().satisfaction}
            className="grid grid-cols-5 gap-2"
          >
            <div className="flex flex-col items-center justify-center">
              <div className={`p-3 rounded-full ${
                form.getValues().satisfaction === 'very-satisfied' ? 'bg-primary/20' : ''
              }`}>
                <RadioGroupItem 
                  value="very-satisfied" 
                  id="satisfaction-very-satisfied" 
                  className="sr-only"
                />
                <Label htmlFor="satisfaction-very-satisfied" className="cursor-pointer">
                  <Smile className="h-8 w-8 text-green-500" />
                </Label>
              </div>
              <span className="text-xs mt-1">Very Satisfied</span>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <div className={`p-3 rounded-full ${
                form.getValues().satisfaction === 'satisfied' ? 'bg-primary/20' : ''
              }`}>
                <RadioGroupItem 
                  value="satisfied" 
                  id="satisfaction-satisfied" 
                  className="sr-only"
                />
                <Label htmlFor="satisfaction-satisfied" className="cursor-pointer">
                  <Smile className="h-8 w-8 text-green-400" />
                </Label>
              </div>
              <span className="text-xs mt-1">Satisfied</span>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <div className={`p-3 rounded-full ${
                form.getValues().satisfaction === 'neutral' ? 'bg-primary/20' : ''
              }`}>
                <RadioGroupItem 
                  value="neutral" 
                  id="satisfaction-neutral" 
                  className="sr-only"
                />
                <Label htmlFor="satisfaction-neutral" className="cursor-pointer">
                  <Meh className="h-8 w-8 text-amber-400" />
                </Label>
              </div>
              <span className="text-xs mt-1">Neutral</span>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <div className={`p-3 rounded-full ${
                form.getValues().satisfaction === 'unsatisfied' ? 'bg-primary/20' : ''
              }`}>
                <RadioGroupItem 
                  value="unsatisfied" 
                  id="satisfaction-unsatisfied" 
                  className="sr-only"
                />
                <Label htmlFor="satisfaction-unsatisfied" className="cursor-pointer">
                  <Frown className="h-8 w-8 text-red-400" />
                </Label>
              </div>
              <span className="text-xs mt-1">Unsatisfied</span>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <div className={`p-3 rounded-full ${
                form.getValues().satisfaction === 'very-unsatisfied' ? 'bg-primary/20' : ''
              }`}>
                <RadioGroupItem 
                  value="very-unsatisfied" 
                  id="satisfaction-very-unsatisfied" 
                  className="sr-only"
                />
                <Label htmlFor="satisfaction-very-unsatisfied" className="cursor-pointer">
                  <Frown className="h-8 w-8 text-red-500" />
                </Label>
              </div>
              <span className="text-xs mt-1">Very Unsatisfied</span>
            </div>
          </RadioGroup>
          {form.formState.errors.satisfaction && (
            <p className="text-red-500 text-xs">{form.formState.errors.satisfaction.message}</p>
          )}
        </div>
        
        {/* Feedback message */}
        <div className="space-y-2">
          <Label htmlFor="message">Your feedback <span className="text-red-500">*</span></Label>
          <Textarea 
            id="message"
            placeholder="Please share your thoughts, suggestions, or concerns..."
            rows={5}
            {...form.register('message')}
          />
          {form.formState.errors.message && (
            <p className="text-red-500 text-xs">{form.formState.errors.message.message}</p>
          )}
        </div>
        
        {/* Contact information - hidden if anonymous */}
        <div className="bg-gray-50 p-4 rounded-md border space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="anonymousFeedback" className="flex items-center cursor-pointer text-sm">
              <User className="h-4 w-4 mr-2 text-gray-500" />
              Submit anonymously
            </Label>
            <Checkbox 
              id="anonymousFeedback" 
              checked={isAnonymous}
              onCheckedChange={(checked) => {
                form.setValue('anonymousFeedback', !!checked);
                if (checked) {
                  form.setValue('contactConsent', false);
                }
              }}
            />
          </div>
          
          {!isAnonymous && (
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input 
                    id="name"
                    placeholder="Your name"
                    {...form.register('name')}
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    placeholder="Your email address"
                    {...form.register('email')}
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="contactConsent" 
                  checked={form.getValues().contactConsent}
                  onCheckedChange={(checked) => {
                    form.setValue('contactConsent', !!checked);
                  }}
                />
                <Label htmlFor="contactConsent" className="text-sm">
                  I consent to being contacted about my feedback
                </Label>
              </div>
            </div>
          )}
        </div>
        
        {/* Additional options for bug reports and safety concerns */}
        {(form.getValues().feedbackType === 'bug' || form.getValues().feedbackType === 'safety') && (
          <div className="space-y-3">
            <Separator />
            
            {form.getValues().feedbackType === 'bug' && (
              <div className="text-xs text-gray-500">
                <p>We'll automatically include your device information and current page URL to help us diagnose the issue.</p>
              </div>
            )}
            
            {form.getValues().feedbackType === 'safety' && (
              <div className="space-y-2">
                <Label htmlFor="urgency">How urgent is this safety concern?</Label>
                <Select 
                  onValueChange={(value) => form.setValue('urgency', value as any)}
                  defaultValue={form.getValues().urgency}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select urgency level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - For awareness only</SelectItem>
                    <SelectItem value="medium">Medium - Should be addressed soon</SelectItem>
                    <SelectItem value="high">High - Requires prompt attention</SelectItem>
                    <SelectItem value="critical">Critical - Immediate action needed</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="bg-amber-50 p-3 rounded-md border border-amber-200 mt-2">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 mr-2" />
                    <div>
                      <p className="text-sm font-medium">Safety Comes First</p>
                      <p className="text-xs text-gray-700 mt-1">
                        If you're reporting an immediate danger or emergency situation, 
                        please also contact local emergency services.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        <div className="flex justify-end gap-2">
          <Button 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Feedback
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
  
  // Compact feedback form (simplified)
  const CompactFeedbackForm = () => (
    <form onSubmit={form.handleSubmit(handleSubmitForm)}>
      <div className="space-y-3">
        <div className="bg-primary/5 p-3 rounded-md">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
            <div className="flex-1">
              <Label className="text-sm font-medium">How would you rate your experience?</Label>
              <div className="flex items-center mt-1 space-x-2">
                <Button 
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={`p-1 ${form.getValues().satisfaction === 'very-unsatisfied' ? 'bg-primary/10' : ''}`}
                  onClick={() => form.setValue('satisfaction', 'very-unsatisfied')}
                >
                  <Frown className="h-6 w-6 text-red-500" />
                </Button>
                <Button 
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={`p-1 ${form.getValues().satisfaction === 'unsatisfied' ? 'bg-primary/10' : ''}`}
                  onClick={() => form.setValue('satisfaction', 'unsatisfied')}
                >
                  <Frown className="h-6 w-6 text-red-400" />
                </Button>
                <Button 
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={`p-1 ${form.getValues().satisfaction === 'neutral' ? 'bg-primary/10' : ''}`}
                  onClick={() => form.setValue('satisfaction', 'neutral')}
                >
                  <Meh className="h-6 w-6 text-amber-400" />
                </Button>
                <Button 
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={`p-1 ${form.getValues().satisfaction === 'satisfied' ? 'bg-primary/10' : ''}`}
                  onClick={() => form.setValue('satisfaction', 'satisfied')}
                >
                  <Smile className="h-6 w-6 text-green-400" />
                </Button>
                <Button 
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={`p-1 ${form.getValues().satisfaction === 'very-satisfied' ? 'bg-primary/10' : ''}`}
                  onClick={() => form.setValue('satisfaction', 'very-satisfied')}
                >
                  <Smile className="h-6 w-6 text-green-500" />
                </Button>
              </div>
            </div>
            
            <div>
              <Label htmlFor="feedbackType" className="text-sm font-medium">Type</Label>
              <Select 
                onValueChange={(value) => form.setValue('feedbackType', value as any)}
                defaultValue={form.getValues().feedbackType}
              >
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {feedbackTypeOptions.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <Textarea 
          placeholder="Tell us your thoughts..."
          rows={3}
          {...form.register('message')}
        />
        {form.formState.errors.message && (
          <p className="text-red-500 text-xs">{form.formState.errors.message.message}</p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="anonymousFeedbackCompact" 
              checked={isAnonymous}
              onCheckedChange={(checked) => {
                form.setValue('anonymousFeedback', !!checked);
              }}
            />
            <Label htmlFor="anonymousFeedbackCompact" className="text-xs">
              Submit anonymously
            </Label>
          </div>
          
          <Button 
            type="submit"
            size="sm"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-3 w-3 mr-1" />
                Send Feedback
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
  
  // Survey form (stepped form)
  const SurveyFeedbackForm = () => {
    // Go to next step
    const goToNextStep = async () => {
      let valid = false;
      
      if (step === 1) {
        // Validate satisfaction in step 1
        valid = await form.trigger('satisfaction');
      } else if (step === 2) {
        // Validate message in step 2
        valid = await form.trigger('message');
      }
      
      if (valid) {
        setStep(step + 1);
      }
    };
    
    // Go to previous step
    const goToPreviousStep = () => {
      setStep(step - 1);
    };
    
    return (
      <div className="space-y-4">
        {/* Progress indicator */}
        <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mb-4">
          <span>Step {step} of 3</span>
          <span>{Math.round((step / 3) * 100)}% complete</span>
        </div>
        
        {/* Step 1: Satisfaction */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-medium">How would you rate your experience?</h3>
              <p className="text-sm text-gray-500 mt-1">
                Let us know how you feel about using Preto.ai
              </p>
            </div>
            
            <div className="flex justify-center space-x-4 my-8">
              {['very-unsatisfied', 'unsatisfied', 'neutral', 'satisfied', 'very-satisfied'].map((rating) => (
                <div key={rating} className="flex flex-col items-center">
                  <Button 
                    type="button"
                    variant="ghost"
                    className={`rounded-full p-3 ${form.getValues().satisfaction === rating ? 'bg-primary/10 ring-2 ring-primary/30' : ''}`}
                    onClick={() => form.setValue('satisfaction', rating as any)}
                  >
                    {getSatisfactionEmoji(rating)}
                  </Button>
                  <span className="text-xs mt-2">
                    {rating.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </span>
                </div>
              ))}
            </div>
            
            {form.formState.errors.satisfaction && (
              <p className="text-red-500 text-center">{form.formState.errors.satisfaction.message}</p>
            )}
            
            <div className="flex justify-end">
              <Button type="button" onClick={goToNextStep}>
                Continue
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 2: Feedback details */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="feedbackType">What would you like to share feedback about?</Label>
              <Select 
                onValueChange={(value) => form.setValue('feedbackType', value as any)}
                defaultValue={form.getValues().feedbackType}
              >
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select feedback type" />
                </SelectTrigger>
                <SelectContent>
                  {feedbackTypeOptions.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center">
                        {getFeedbackTypeIcon(type.value)}
                        <span className="ml-2">{type.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="message">Please share your feedback <span className="text-red-500">*</span></Label>
              <Textarea 
                id="message"
                placeholder="What did you like? What could be improved?"
                rows={5}
                {...form.register('message')}
              />
              {form.formState.errors.message && (
                <p className="text-red-500 text-xs">{form.formState.errors.message.message}</p>
              )}
            </div>
            
            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={goToPreviousStep}>
                Back
              </Button>
              <Button type="button" onClick={goToNextStep}>
                Continue
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 3: Contact information */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="anonymousFeedbackSurvey" 
                  checked={isAnonymous}
                  onCheckedChange={(checked) => {
                    form.setValue('anonymousFeedback', !!checked);
                    if (checked) {
                      form.setValue('contactConsent', false);
                    }
                  }}
                />
                <Label htmlFor="anonymousFeedbackSurvey">
                  Submit anonymously
                </Label>
              </div>
              
              {!isAnonymous && (
                <div className="space-y-3 mt-3">
                  <div>
                    <Label htmlFor="name">Name (optional)</Label>
                    <Input 
                      id="name"
                      placeholder="Your name"
                      {...form.register('name')}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email (optional)</Label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="Your email address"
                      {...form.register('email')}
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="contactConsentSurvey" 
                      checked={form.getValues().contactConsent}
                      onCheckedChange={(checked) => {
                        form.setValue('contactConsent', !!checked);
                      }}
                      disabled={isAnonymous}
                    />
                    <Label htmlFor="contactConsentSurvey" className={isAnonymous ? 'text-gray-400' : ''}>
                      I'm open to being contacted about my feedback
                    </Label>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-primary/5 p-3 rounded-md border border-primary/20">
              <h4 className="text-sm font-medium flex items-center">
                <Info className="h-4 w-4 mr-2 text-primary" />
                Feedback Summary
              </h4>
              
              <div className="mt-2 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>Rating:</span>
                  <Badge className={getSatisfactionColor(form.getValues().satisfaction)}>
                    {form.getValues().satisfaction.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span>Type:</span>
                  <Badge variant="outline">
                    {feedbackTypeOptions.find(t => t.value === form.getValues().feedbackType)?.label}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={goToPreviousStep}>
                Back
              </Button>
              <Button 
                type="button"
                onClick={form.handleSubmit(handleSubmitForm)}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageSquare className="h-5 w-5 mr-2 text-primary" />
          {variant === 'survey' ? 'Quick Survey' : 'Share Your Feedback'}
        </CardTitle>
        <CardDescription>
          {variant === 'survey' 
            ? 'Help us improve by sharing your thoughts'
            : 'Your feedback helps us make Preto.ai better for you'}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {variant === 'full' && <FullFeedbackForm />}
        {variant === 'compact' && <CompactFeedbackForm />}
        {variant === 'survey' && <SurveyFeedbackForm />}
      </CardContent>
      
      <CardFooter className="border-t pt-4 text-xs text-gray-500 flex items-center">
        <BellRing className="h-3 w-3 mr-1" />
        We value your input and use it to improve your experience.
      </CardFooter>
    </Card>
  );
}