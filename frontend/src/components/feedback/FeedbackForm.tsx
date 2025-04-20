import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Users } from '@/components/ui/users'; // Assuming this component exists


// Define the feedback form schema
const feedbackSchema = z.object({
  feedbackType: z.enum(['general', 'bug', 'feature', 'data'], {
    required_error: 'Please select a feedback type',
  }),
  message: z.string().min(3, 'Please provide more details'),
  category: z.string().optional(),
  rating: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().min(1).max(5).optional()
  ),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export function FeedbackForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      feedbackType: 'general',
      message: '',
      category: '',
      rating: undefined,
    },
  });

  async function onSubmit(data: FeedbackFormValues) {
    setIsSubmitting(true);
    try {
      // Add browser metadata
      const metadata = {
        userAgent: navigator.userAgent,
        url: window.location.href,
        timestamp: new Date().toISOString(),
      };

      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, metadata }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit feedback');
      }

      toast({
        title: 'Feedback Submitted',
        description: 'Thank you for your feedback! We appreciate your input.',
        variant: 'default',
      });

      // Reset the form
      form.reset();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      toast({
        title: 'Submission Failed',
        description: `Error: ${errorMessage}. Please try again.`,
        variant: 'destructive',
      });
      console.error('Error submitting feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Share Your Feedback</CardTitle>
        <CardDescription>
          Join 500+ travelers who have helped improve safety information. Your feedback directly impacts the community.
        </CardDescription>
        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>12 contributors this week</span>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label>What type of feedback do you have?</Label>
            <RadioGroup
              defaultValue="general"
              onValueChange={(value) => form.setValue('feedbackType', value as any)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="general" id="general" />
                <Label htmlFor="general">General Feedback</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="feature" id="feature" />
                <Label htmlFor="feature">Feature Request</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="bug" id="bug" />
                <Label htmlFor="bug">Bug Report</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="data" id="data" />
                <Label htmlFor="data">Safety Data Feedback</Label>
              </div>
            </RadioGroup>
            {form.formState.errors.feedbackType && (
              <p className="text-sm text-red-500">{form.formState.errors.feedbackType.message}</p>
            )}
          </div>

          {form.watch('feedbackType') === 'data' && (
            <div className="space-y-2">
              <Label htmlFor="category">Which destination's data are you referring to?</Label>
              <Input
                id="category"
                placeholder="E.g., Paris, Tokyo, etc."
                {...form.register('category')}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="message">Your Feedback</Label>
            <Textarea
              id="message"
              placeholder="Tell us what you think..."
              className="min-h-[120px]"
              {...form.register('message')}
            />
            {form.formState.errors.message && (
              <p className="text-sm text-red-500">{form.formState.errors.message.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="rating">Rate your experience (1-5)</Label>
            <Input
              id="rating"
              type="number"
              min={1}
              max={5}
              placeholder="Rate from 1 to 5"
              {...form.register('rating')}
            />
            {form.formState.errors.rating && (
              <p className="text-sm text-red-500">{form.formState.errors.rating.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}