import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import RealTimeAlerts from '@/components/safety/RealTimeAlerts';

// Alert creation form schema
const alertFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Content must be at least 10 characters"),
  severity: z.enum(["low", "medium", "high", "critical"]),
  alertType: z.enum(["crime", "weather", "transportation", "health", "civil_unrest", "natural_disaster", "other"]),
  source: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  radius: z.coerce.number().optional(),
  destinationId: z.coerce.number().optional(),
});

type AlertFormValues = z.infer<typeof alertFormSchema>;

export default function SafetyAlerts() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("view");
  const [selectedDestinationId, setSelectedDestinationId] = useState<number | null>(null);
  const [showMap, setShowMap] = useState(false);
  
  // Default values for the form
  const defaultValues: Partial<AlertFormValues> = {
    severity: "medium",
    alertType: "other",
    radius: 1000,
  };
  
  // Form setup
  const form = useForm<AlertFormValues>({
    resolver: zodResolver(alertFormSchema),
    defaultValues,
  });
  
  // Create alert mutation
  const createAlertMutation = useMutation({
    mutationFn: (data: AlertFormValues) => 
      apiRequest('POST', '/api/safety-alerts', data)
        .then(res => {
          if (!res.ok) throw new Error('Failed to create alert');
          return res.json();
        }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/safety-alerts/active'] });
      toast({
        title: "Alert Created",
        description: "Your safety alert has been published",
      });
      form.reset(defaultValues);
      setActiveTab("view");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create alert",
        variant: "destructive",
      });
    }
  });
  
  // Form submission handler
  const onSubmit = (data: AlertFormValues) => {
    createAlertMutation.mutate(data);
  };
  
  return (
    <div className="container py-8">
      <Helmet>
        <title>Safety Alerts | Preto.ai</title>
      </Helmet>
      
      <h1 className="text-3xl font-bold mb-6">Safety Alerts</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="view">View Alerts</TabsTrigger>
              <TabsTrigger value="create">Create Alert</TabsTrigger>
              <TabsTrigger value="map">Map View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="view">
              <Card>
                <CardHeader>
                  <CardTitle>Filter Alerts</CardTitle>
                  <CardDescription>View safety alerts by location or type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="flex-1">
                      <Select 
                        value={selectedDestinationId?.toString() || "all"} 
                        onValueChange={(value) => setSelectedDestinationId(value === "all" ? null : parseInt(value))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a destination" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All destinations</SelectItem>
                          <SelectItem value="1">Paris</SelectItem>
                          <SelectItem value="2">New York</SelectItem>
                          <SelectItem value="3">Tokyo</SelectItem>
                          <SelectItem value="4">Mumbai</SelectItem>
                          <SelectItem value="5">Barcelona</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full sm:w-auto"
                      onClick={() => setSelectedDestinationId(null)}
                    >
                      Reset Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <div className="mt-6">
                <RealTimeAlerts 
                  destinationId={selectedDestinationId || undefined} 
                  showFullDetails={true} 
                />
              </div>
            </TabsContent>
            
            <TabsContent value="create">
              <Card>
                <CardHeader>
                  <CardTitle>Create Safety Alert</CardTitle>
                  <CardDescription>Add a new real-time safety alert</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Alert Title</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter alert title" {...field} />
                            </FormControl>
                            <FormDescription>
                              Provide a clear, concise title for the alert
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="severity"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Severity</FormLabel>
                              <Select 
                                value={field.value} 
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select severity" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="low">Low</SelectItem>
                                  <SelectItem value="medium">Medium</SelectItem>
                                  <SelectItem value="high">High</SelectItem>
                                  <SelectItem value="critical">Critical</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormDescription>
                                Indicate how severe the alert is
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="alertType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Alert Type</FormLabel>
                              <Select 
                                value={field.value} 
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="crime">Crime</SelectItem>
                                  <SelectItem value="weather">Weather</SelectItem>
                                  <SelectItem value="transportation">Transportation</SelectItem>
                                  <SelectItem value="health">Health</SelectItem>
                                  <SelectItem value="civil_unrest">Civil Unrest</SelectItem>
                                  <SelectItem value="natural_disaster">Natural Disaster</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormDescription>
                                Categorize the type of alert
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Alert Content</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe the alert in detail" 
                                className="min-h-32" 
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Provide detailed information about the alert
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="source"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Source (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Source of the alert information" {...field} />
                            </FormControl>
                            <FormDescription>
                              Indicate where this information came from
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="destinationId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Destination</FormLabel>
                            <Select 
                              value={field.value?.toString() || ""} 
                              onValueChange={(value) => field.onChange(value ? parseInt(value) : undefined)}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select destination" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">Paris</SelectItem>
                                <SelectItem value="2">New York</SelectItem>
                                <SelectItem value="3">Tokyo</SelectItem>
                                <SelectItem value="4">Mumbai</SelectItem>
                                <SelectItem value="5">Barcelona</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormDescription>
                              Associate the alert with a specific destination
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FormField
                          control={form.control}
                          name="latitude"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Latitude (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., 48.8566" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="longitude"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Longitude (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., 2.3522" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="radius"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Radius (meters)</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="Alert radius in meters" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="flex justify-end">
                        <Button 
                          type="submit" 
                          disabled={createAlertMutation.isPending}
                        >
                          {createAlertMutation.isPending ? "Publishing..." : "Publish Alert"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="map">
              <Card>
                <CardHeader>
                  <CardTitle>Map View</CardTitle>
                  <CardDescription>View safety alerts near your location</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <p>This view uses your current location to show relevant alerts nearby.</p>
                    <div className="flex justify-center mt-4">
                      <Button 
                        variant={showMap ? "secondary" : "default"}
                        onClick={() => setShowMap(!showMap)}
                      >
                        {showMap ? "Disable Location" : "Enable Location Services"}
                      </Button>
                    </div>
                  </div>
                  
                  {showMap && (
                    <div className="mt-6">
                      <div className="bg-muted p-6 rounded-lg text-center mb-6">
                        <p className="text-muted-foreground mb-2">Using your current location</p>
                        <p className="font-medium">Showing alerts within 5km radius</p>
                      </div>
                      
                      <RealTimeAlerts showMap={true} showFullDetails={true} />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Real-time alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center mb-4">
                <RealTimeAlerts />
              </div>
              <p className="text-sm text-muted-foreground">
                Stay informed with real-time safety alerts. When new safety information becomes available, 
                you'll receive instant notifications here.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Alert Settings</CardTitle>
              <CardDescription>Customize your alert preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                  </div>
                  <Button variant="outline" size="sm" disabled>Coming Soon</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Get text alerts</p>
                  </div>
                  <Button variant="outline" size="sm" disabled>Coming Soon</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Alert Radius</p>
                    <p className="text-sm text-muted-foreground">Location-based alert distance</p>
                  </div>
                  <Button variant="outline" size="sm" disabled>Coming Soon</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}