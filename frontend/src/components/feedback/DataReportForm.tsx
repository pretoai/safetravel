import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

// Define the data report form schema
const dataReportSchema = z.object({
  itemType: z.enum(['destination', 'accommodation', 'activity'], {
    required_error: 'Please select a data type',
  }),
  itemId: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number({ required_error: 'Please enter an ID' }).min(1, 'ID must be a positive number')
  ),
  issue: z.string().min(3, 'Please describe the issue in more detail'),
  correction: z.string().optional(),
});

type DataReportFormValues = z.infer<typeof dataReportSchema>;

export function DataReportForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<DataReportFormValues>({
    resolver: zodResolver(dataReportSchema),
    defaultValues: {
      itemType: 'destination',
      issue: '',
      correction: '',
    },
  });

  async function onSubmit(data: DataReportFormValues) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/data-reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit report');
      }

      toast({
        title: 'Report Submitted',
        description: 'Thank you for helping us improve our data! We will review your report.',
        variant: 'default',
      });

      // Reset the form
      form.reset();
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: 'There was an error submitting your report. Please try again.',
        variant: 'destructive',
      });
      console.error('Error submitting data report:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Report Inaccurate Data</CardTitle>
        <CardDescription>
          Help us improve our safety information by reporting any inaccuracies you've noticed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="itemType">Data Type</Label>
            <Select
              onValueChange={(value) => form.setValue('itemType', value as any)}
              defaultValue="destination"
            >
              <SelectTrigger>
                <SelectValue placeholder="Select data type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="destination">Destination</SelectItem>
                <SelectItem value="accommodation">Accommodation</SelectItem>
                <SelectItem value="activity">Activity</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.itemType && (
              <p className="text-sm text-red-500">{form.formState.errors.itemType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="itemId">ID (if known)</Label>
            <Input
              id="itemId"
              type="number"
              placeholder="Enter the ID of the item"
              {...form.register('itemId')}
            />
            <p className="text-xs text-muted-foreground">
              <AlertCircle className="h-3 w-3 inline mr-1" />
              You can find the ID in the URL when viewing the item details
            </p>
            {form.formState.errors.itemId && (
              <p className="text-sm text-red-500">{form.formState.errors.itemId.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="issue">What's incorrect?</Label>
            <Textarea
              id="issue"
              placeholder="Please describe what information is inaccurate..."
              className="min-h-[100px]"
              {...form.register('issue')}
            />
            {form.formState.errors.issue && (
              <p className="text-sm text-red-500">{form.formState.errors.issue.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="correction">Suggested correction (optional)</Label>
            <Textarea
              id="correction"
              placeholder="If you know the correct information, please share it here..."
              className="min-h-[100px]"
              {...form.register('correction')}
            />
            {form.formState.errors.correction && (
              <p className="text-sm text-red-500">{form.formState.errors.correction.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}