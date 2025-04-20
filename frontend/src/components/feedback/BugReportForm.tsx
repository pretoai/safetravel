import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertCircle, Bug } from 'lucide-react';

// Define the bug report form schema
const bugReportSchema = z.object({
  title: z.string().min(3, 'Please provide a brief title for the bug'),
  description: z.string().min(10, 'Please provide more details about the bug'),
  severity: z.enum(['low', 'medium', 'high', 'critical'], {
    required_error: 'Please select a severity level',
  }),
  steps: z.string().min(10, 'Please provide steps to reproduce the bug'),
  url: z.string().optional(),
  browser: z.string().optional(),
  device: z.string().optional(),
  screenshot: z.string().optional(),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  contactAllowed: z.boolean().default(false),
});

type BugReportFormValues = z.infer<typeof bugReportSchema>;

export function BugReportForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BugReportFormValues>({
    resolver: zodResolver(bugReportSchema),
    defaultValues: {
      title: '',
      description: '',
      severity: 'medium',
      steps: '',
      url: '',
      browser: '',
      device: '',
      screenshot: '',
      email: '',
      contactAllowed: false,
    },
  });

  async function onSubmit(data: BugReportFormValues) {
    setIsSubmitting(true);
    try {
      // Add browser metadata automatically
      const metadata = {
        userAgent: navigator.userAgent,
        url: window.location.href,
        timestamp: new Date().toISOString(),
        screen: {
          width: window.innerWidth,
          height: window.innerHeight,
        }
      };

      const response = await fetch('/api/bug-reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, metadata }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit bug report');
      }

      toast({
        title: 'Bug Report Submitted',
        description: 'Thank you for reporting this issue! Our team will investigate it.',
        variant: 'default',
      });

      // Reset the form
      form.reset();
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: 'There was an error submitting your bug report. Please try again.',
        variant: 'destructive',
      });
      console.error('Error submitting bug report:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Pre-fill browser and device info using useEffect
  useEffect(() => {
    const userAgent = navigator.userAgent;
    let browserInfo = 'Unknown browser';
    let deviceInfo = 'Unknown device';

    // Extract browser info
    if (userAgent.indexOf('Chrome') > -1) browserInfo = 'Chrome';
    else if (userAgent.indexOf('Safari') > -1) browserInfo = 'Safari';
    else if (userAgent.indexOf('Firefox') > -1) browserInfo = 'Firefox';
    else if (userAgent.indexOf('Edge') > -1) browserInfo = 'Edge';
    else if (userAgent.indexOf('MSIE') > -1 || userAgent.indexOf('Trident') > -1) browserInfo = 'Internet Explorer';

    // Extract device info
    if (userAgent.indexOf('Mobile') > -1) deviceInfo = 'Mobile';
    else if (userAgent.indexOf('Tablet') > -1) deviceInfo = 'Tablet';
    else deviceInfo = 'Desktop';

    // Add version info to browser
    const browserMatch = userAgent.match(/(Chrome|Safari|Firefox|Edge|MSIE)\/(\d+\.\d+)/);
    if (browserMatch && browserMatch[2]) {
      browserInfo += ` ${browserMatch[2]}`;
    }

    // Add OS info to device
    if (userAgent.indexOf('Windows') > -1) deviceInfo += ' (Windows)';
    else if (userAgent.indexOf('Mac') > -1) deviceInfo += ' (Mac)';
    else if (userAgent.indexOf('Linux') > -1) deviceInfo += ' (Linux)';
    else if (userAgent.indexOf('Android') > -1) deviceInfo += ' (Android)';
    else if (userAgent.indexOf('iOS') > -1) deviceInfo += ' (iOS)';

    form.setValue('browser', browserInfo);
    form.setValue('device', deviceInfo);
    form.setValue('url', window.location.href);
  }, [form]);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bug className="h-5 w-5" />
          Report a Bug
        </CardTitle>
        <CardDescription>
          Help us squash bugs by providing detailed information about the issue you encountered.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Bug Title</Label>
            <Input
              id="title"
              placeholder="E.g., 'App crashes when viewing Paris details'"
              {...form.register('title')}
            />
            {form.formState.errors.title && (
              <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="severity">Bug Severity</Label>
            <Select
              onValueChange={(value) => form.setValue('severity', value as any)}
              defaultValue="medium"
            >
              <SelectTrigger>
                <SelectValue placeholder="Select severity level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Minor display issues, typos</SelectItem>
                <SelectItem value="medium">Medium - Functionality issues that don't prevent usage</SelectItem>
                <SelectItem value="high">High - Severe issues affecting core functionality</SelectItem>
                <SelectItem value="critical">Critical - App crashes, data loss, security issues</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.severity && (
              <p className="text-sm text-red-500">{form.formState.errors.severity.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Bug Description</Label>
            <Textarea
              id="description"
              placeholder="Please describe what happened in detail..."
              className="min-h-[100px]"
              {...form.register('description')}
            />
            {form.formState.errors.description && (
              <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="steps">Steps to Reproduce</Label>
            <Textarea
              id="steps"
              placeholder="Please list the exact steps to reproduce this bug..."
              className="min-h-[100px]"
              {...form.register('steps')}
            />
            <p className="text-xs text-muted-foreground">
              <AlertCircle className="h-3 w-3 inline mr-1" />
              The more detailed your steps, the easier it will be for us to fix the issue
            </p>
            {form.formState.errors.steps && (
              <p className="text-sm text-red-500">{form.formState.errors.steps.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">URL where the bug occurred</Label>
            <Input
              id="url"
              placeholder="https://preto.ai/..."
              {...form.register('url')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="browser">Browser</Label>
              <Input
                id="browser"
                placeholder="Chrome, Safari, Firefox, etc."
                {...form.register('browser')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="device">Device</Label>
              <Input
                id="device"
                placeholder="Desktop, iPhone, Android, etc."
                {...form.register('device')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="screenshot">Screenshot URL (if available)</Label>
            <Input
              id="screenshot"
              placeholder="Link to a screenshot of the bug"
              {...form.register('screenshot')}
            />
            <p className="text-xs text-muted-foreground">
              If you have a screenshot, please upload it to an image sharing service and paste the URL here
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email (optional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...form.register('email')}
            />
            <div className="flex items-center space-x-2 mt-2">
              <Checkbox 
                id="contactAllowed" 
                {...form.register('contactAllowed')}
              />
              <Label htmlFor="contactAllowed" className="text-sm">
                I'm willing to provide more details if needed
              </Label>
            </div>
            {form.formState.errors.email && (
              <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Bug Report'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}