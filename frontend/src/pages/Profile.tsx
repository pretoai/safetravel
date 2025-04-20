import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Link } from 'wouter';
import { ProtectedRoute } from '@/lib/protected-route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  User, 
  MapPin, 
  Shield, 
  Bell, 
  Lock, 
  LogOut,
  Save,
  BookMarked,
  Star,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Profile = () => {
  const { user, logoutMutation } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [isUpdating, setIsUpdating] = useState(false);

  // Mock data for saved destinations
  const savedDestinations = [
    { id: 1, name: 'Amsterdam', country: 'Netherlands', safetyScore: 85 },
    { id: 2, name: 'Barcelona', country: 'Spain', safetyScore: 78 },
  ];

  const handleUpdateProfile = async () => {
    setIsUpdating(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been updated successfully.',
      });
    } catch (error) {
      toast({
        title: 'Update Failed',
        description: 'There was an error updating your profile.',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  // We're not using the ProtectedRoute component wrapper anymore, since App.tsx routes already handle protection
  return (
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-1/4">
            <Card>
              <CardHeader className="text-center">
                <Avatar className="h-24 w-24 mx-auto mb-2">
                  <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=8A2BE2&color=fff`} />
                  <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <CardTitle>{user?.name}</CardTitle>
                <CardDescription>{user?.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <Button 
                    variant={activeTab === 'profile' ? 'default' : 'ghost'} 
                    className="justify-start"
                    onClick={() => setActiveTab('profile')}
                  >
                    <User className="mr-2 h-4 w-4" />
                    Profile Information
                  </Button>
                  <Button 
                    variant={activeTab === 'safety' ? 'default' : 'ghost'} 
                    className="justify-start"
                    onClick={() => setActiveTab('safety')}
                  >
                    <Shield className="mr-2 h-4 w-4" />
                    Safety Preferences
                  </Button>
                  <Button 
                    variant={activeTab === 'saved' ? 'default' : 'ghost'} 
                    className="justify-start"
                    onClick={() => setActiveTab('saved')}
                  >
                    <BookMarked className="mr-2 h-4 w-4" />
                    Saved Places
                  </Button>
                  <Button 
                    variant={activeTab === 'notifications' ? 'default' : 'ghost'} 
                    className="justify-start"
                    onClick={() => setActiveTab('notifications')}
                  >
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                  </Button>
                  <Button 
                    variant={activeTab === 'security' ? 'default' : 'ghost'} 
                    className="justify-start"
                    onClick={() => setActiveTab('security')}
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    Security
                  </Button>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => logoutMutation.mutate()}
                  disabled={logoutMutation.isPending}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Main Content */}
          <div className="w-full md:w-3/4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="safety">Safety</TabsTrigger>
                <TabsTrigger value="saved">Saved</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>
                      Update your personal information and preferences.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue={user?.name} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue={user?.email} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Your phone number" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergency-contact">Emergency Contact</Label>
                        <Input id="emergency-contact" type="tel" placeholder="Emergency contact number" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <textarea 
                        id="bio" 
                        className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background"
                        placeholder="Tell us about yourself and your travel preferences"
                      />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={handleUpdateProfile} disabled={isUpdating}>
                      {isUpdating ? 'Updating...' : 'Update Profile'}
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="safety">
                <Card>
                  <CardHeader>
                    <CardTitle>Safety Preferences</CardTitle>
                    <CardDescription>
                      Customize your safety settings and preferences.
                    </CardDescription>
                    <div className="mt-2">
                      <Link href="/profile/settings">
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Advanced Safety Profile Settings
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium">Safety Concerns</h3>
                      <p className="text-sm text-muted-foreground">
                        Select the safety factors that matter most to you when traveling.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="walkability" className="rounded" defaultChecked />
                          <Label htmlFor="walkability">Walkability</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="public-transport" className="rounded" defaultChecked />
                          <Label htmlFor="public-transport">Public Transport</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="harassment" className="rounded" defaultChecked />
                          <Label htmlFor="harassment">Low Harassment</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="petty-crime" className="rounded" defaultChecked />
                          <Label htmlFor="petty-crime">Low Petty Crime</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="medical" className="rounded" defaultChecked />
                          <Label htmlFor="medical">Medical Access</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="lighting" className="rounded" />
                          <Label htmlFor="lighting">Street Lighting</Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-medium">Safety Score Threshold</h3>
                      <p className="text-sm text-muted-foreground">
                        Set your minimum acceptable safety score for recommended destinations.
                      </p>
                      <div className="flex items-center gap-2">
                        <input 
                          type="range" 
                          min="50" 
                          max="100" 
                          defaultValue="75"
                          className="w-full" 
                        />
                        <span className="w-12 text-center font-medium">75</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={handleUpdateProfile} disabled={isUpdating}>
                      {isUpdating ? 'Saving...' : 'Save Preferences'}
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="saved">
                <Card>
                  <CardHeader>
                    <CardTitle>Saved Places</CardTitle>
                    <CardDescription>
                      Destinations you've saved for future reference.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {savedDestinations.length === 0 ? (
                      <div className="text-center py-8">
                        <BookMarked className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-muted-foreground">You haven't saved any destinations yet.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {savedDestinations.map(destination => (
                          <Card key={destination.id}>
                            <CardContent className="p-4 flex items-start space-x-4">
                              <div className="bg-primary/10 p-2 rounded-full">
                                <MapPin className="h-6 w-6 text-primary" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-medium">{destination.name}</h3>
                                <p className="text-sm text-muted-foreground">{destination.country}</p>
                                <div className="flex items-center mt-2">
                                  <div className={`h-2 w-2 rounded-full ${
                                    destination.safetyScore >= 80 ? 'bg-green-500' : 
                                    destination.safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                  } mr-2`} />
                                  <span className="text-sm">Safety Score: {destination.safetyScore}</span>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Star className="h-4 w-4" />
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                    <CardDescription>
                      Control when and how you receive notifications.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Email Notifications</h3>
                          <p className="text-sm text-muted-foreground">
                            Receive important alerts via email
                          </p>
                        </div>
                        <div className="h-6 w-12 rounded-full bg-primary relative cursor-pointer">
                          <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Safety Alerts</h3>
                          <p className="text-sm text-muted-foreground">
                            Get notifications about safety changes in your saved destinations
                          </p>
                        </div>
                        <div className="h-6 w-12 rounded-full bg-primary relative cursor-pointer">
                          <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Travel Tips</h3>
                          <p className="text-sm text-muted-foreground">
                            Receive helpful travel tips and suggestions
                          </p>
                        </div>
                        <div className="h-6 w-12 rounded-full bg-gray-300 relative cursor-pointer">
                          <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={handleUpdateProfile} disabled={isUpdating}>
                      {isUpdating ? 'Saving...' : 'Save Settings'}
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>
                      Manage your account security and privacy.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium">Change Password</h3>
                      <div className="grid gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-password">New Password</Label>
                          <Input id="new-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirm-password">Confirm New Password</Label>
                          <Input id="confirm-password" type="password" />
                        </div>
                      </div>
                      <Button className="mt-4">Update Password</Button>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <h3 className="text-lg font-medium">Two-Factor Authentication</h3>
                      <p className="text-sm text-muted-foreground">
                        Add an extra layer of security to your account.
                      </p>
                      <Button variant="outline" className="mt-2">Enable 2FA</Button>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <h3 className="text-lg font-medium text-red-600">Danger Zone</h3>
                      <p className="text-sm text-muted-foreground">
                        Permanently delete your account and all associated data.
                      </p>
                      <Button variant="destructive" className="mt-2">Delete Account</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
  );
};

export default Profile;