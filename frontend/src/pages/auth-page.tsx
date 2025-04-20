import { useAuth } from '@/hooks/use-auth';
import { Redirect } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';
import { FaGoogle, FaReddit } from 'react-icons/fa';

export default function AuthPage() {
  const { user, loginWithGoogle, loginWithReddit } = useAuth();

  // If user is already logged in, redirect to dashboard
  if (user) {
    return <Redirect to="/dashboard" />;
  }

  return (
    <div className="container flex flex-col lg:flex-row min-h-screen py-12">
      {/* Left side - Auth options */}
      <div className="lg:w-1/2 flex flex-col justify-center items-center">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-6">
            <Shield className="h-12 w-12 text-primary mb-2" />
            <h1 className="text-3xl font-bold tracking-tight">Welcome to Preto.ai</h1>
            <p className="text-muted-foreground text-center mt-2">
              Your travel safety companion for the journey ahead
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Sign in to your account</CardTitle>
              <CardDescription>
                Choose your preferred sign in method to access your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                variant="outline" 
                className="w-full flex items-center justify-center gap-2 h-12" 
                onClick={() => loginWithGoogle()}
              >
                <FaGoogle className="h-5 w-5" />
                <span>Continue with Google</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full flex items-center justify-center gap-2 h-12" 
                onClick={() => loginWithReddit()}
              >
                <FaReddit className="h-5 w-5" />
                <span>Continue with Reddit</span>
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Secure Authentication
                  </span>
                </div>
              </div>

              <p className="text-sm text-center text-muted-foreground">
                By signing in, you agree to our <a href="/terms" className="underline">Terms of Service</a> and <a href="/privacy" className="underline">Privacy Policy</a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right side - Hero section */}
      <div className="lg:w-1/2 flex flex-col justify-center p-8 mt-8 lg:mt-0">
        <div className="bg-muted p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Your Safety Companion While Traveling</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-primary/10 p-2 rounded-full mr-4">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Community-Driven Safety Data</h3>
                <p className="text-muted-foreground">
                  Access real safety information shared by other travelers
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary/10 p-2 rounded-full mr-4">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Personalized Safety Insights</h3>
                <p className="text-muted-foreground">
                  Get recommendations tailored to your specific needs and concerns
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary/10 p-2 rounded-full mr-4">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Local Knowledge & Resources</h3>
                <p className="text-muted-foreground">
                  Discover safe accommodations, transportation options, and more
                </p>
              </div>
            </div>
          </div>
          <blockquote className="border-l-4 border-primary pl-4 mt-6 italic">
            "Travel with confidence knowing you have reliable safety information at your fingertips."
          </blockquote>
        </div>
      </div>
    </div>
  );
}