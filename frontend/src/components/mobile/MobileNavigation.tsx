import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { 
  Home, Menu, Map, Shield, User, MessageSquare, Bell, 
  Settings, Compass, ChevronRight, LogOut, LogIn,
  BookMarked, Award, Star, Calendar, Clock, Info,
  Heart, CheckSquare, X, Search, Plus, AlertCircle
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  iconActive: React.ReactNode;
  protected?: boolean;
  children?: {
    name: string;
    path: string;
    icon: React.ReactNode;
  }[];
}

export default function MobileNavigation() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [bottomBarVisible, setBottomBarVisible] = useState(true);
  
  // Handle logout
  const handleLogout = () => {
    logoutMutation.mutate();
    setIsMenuOpen(false);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out"
    });
  };
  
  // Define the navigation items
  const navItems: NavItem[] = [
    {
      name: "Home",
      path: user ? "/dashboard" : "/",
      icon: <Home className="h-5 w-5" />,
      iconActive: <Home className="h-5 w-5 text-primary" />,
    },
    {
      name: "Explore",
      path: "/search/all",
      icon: <Compass className="h-5 w-5" />,
      iconActive: <Compass className="h-5 w-5 text-primary" />,
      children: [
        {
          name: "All Destinations",
          path: "/search/all",
          icon: <Map className="h-4 w-4 mr-2" />,
        },
        {
          name: "Top Rated",
          path: "/search/top-rated",
          icon: <Star className="h-4 w-4 mr-2" />,
        },
        {
          name: "Nearby",
          path: "/search/nearby",
          icon: <MapPin className="h-4 w-4 mr-2" />,
        },
      ]
    },
    {
      name: "Community",
      path: "/forums",
      icon: <MessageSquare className="h-5 w-5" />,
      iconActive: <MessageSquare className="h-5 w-5 text-primary" />,
    },
    {
      name: "Alerts",
      path: "/safety-alerts",
      icon: <Bell className="h-5 w-5" />,
      iconActive: <Bell className="h-5 w-5 text-primary" />,
      protected: true,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <User className="h-5 w-5" />,
      iconActive: <User className="h-5 w-5 text-primary" />,
      protected: true,
      children: [
        {
          name: "My Profile",
          path: "/profile",
          icon: <User className="h-4 w-4 mr-2" />,
        },
        {
          name: "Saved Items",
          path: "/saved",
          icon: <BookMarked className="h-4 w-4 mr-2" />,
        },
        {
          name: "My Trips",
          path: "/trips",
          icon: <Calendar className="h-4 w-4 mr-2" />,
        },
        {
          name: "Settings",
          path: "/profile/settings",
          icon: <Settings className="h-4 w-4 mr-2" />,
        },
      ]
    },
  ];
  
  // Handle scroll direction detection for hiding/showing the bottom bar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY + 10) {
        setScrollDirection('down');
        if (bottomBarVisible) setBottomBarVisible(false);
      } else if (currentScrollY < lastScrollY - 10 || currentScrollY <= 0) {
        setScrollDirection('up');
        if (!bottomBarVisible) setBottomBarVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, bottomBarVisible]);
  
  // Check if a route is active
  const isActive = (path: string) => {
    return location === path || (path !== '/' && location.startsWith(path));
  };
  
  // Component for the MapPin icon (to avoid missing reference error)
  const MapPin = ({ className }: { className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
  
  // Mobile bottom navigation bar
  const BottomBar = () => (
    <div 
      className={`fixed bottom-0 left-0 right-0 bg-white border-t z-40 transition-transform duration-300 ${
        bottomBarVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex justify-around items-center h-16">
        {navItems.map((item, index) => {
          // Skip protected routes for non-authenticated users
          if (item.protected && !user) return null;
          
          // Only show first 5 items in bottom bar
          if (index >= 5) return null;
          
          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant="ghost"
                size="icon"
                className={`flex flex-col items-center justify-center h-14 w-14 rounded-none ${
                  isActive(item.path) ? 'text-primary' : 'text-gray-500'
                }`}
              >
                {isActive(item.path) ? item.iconActive : item.icon}
                <span className="text-[10px] mt-1">{item.name}</span>
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
  
  return (
    <>
      {/* Mobile Side Navigation Menu */}
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden fixed top-4 right-4 z-50"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[85%] max-w-sm p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="flex items-center">
              <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-2">
                P
              </div>
              <span className="font-bold">Preto.ai</span>
            </SheetTitle>
          </SheetHeader>
          
          <div className="py-2">
            {user && (
              <div className="p-4 mb-2 bg-primary/5 flex items-center">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-lg mr-3">
                  {user?.name?.[0].toUpperCase() || 'U'}
                </div>
                <div>
                  <div className="font-medium">{user?.name || 'User'}</div>
                  <div className="text-xs text-gray-500">{user?.email || ''}</div>
                </div>
              </div>
            )}
            
            <div className="space-y-1 p-2">
              {/* Main navigation items */}
              {navItems.map((item) => {
                // Skip protected routes for non-authenticated users
                if (item.protected && !user) return null;
                
                return (
                  <div key={item.path}>
                    {/* Main item */}
                    <Link href={item.path}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start ${
                          isActive(item.path) ? 'bg-primary/10 text-primary font-medium' : ''
                        }`}
                        onClick={() => !item.children && setIsMenuOpen(false)}
                      >
                        {isActive(item.path) ? item.iconActive : item.icon}
                        <span className="ml-2">{item.name}</span>
                        {item.children && (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </Button>
                    </Link>
                    
                    {/* Sub-items if any */}
                    {item.children && isActive(item.path) && (
                      <div className="ml-6 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <Link key={child.path} href={child.path}>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`w-full justify-start ${
                                isActive(child.path) ? 'bg-primary/5 text-primary font-medium' : ''
                              }`}
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {child.icon}
                              <span>{child.name}</span>
                            </Button>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              
              {/* Enhanced Dashboard link */}
              {user && (
                <Link href="/enhanced-dashboard">
                  <Button
                    variant="ghost"
                    className={`w-full justify-start ${
                      isActive('/enhanced-dashboard') ? 'bg-primary/10 text-primary font-medium' : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <AlertCircle className={`h-5 w-5 ${isActive('/enhanced-dashboard') ? 'text-primary' : ''}`} />
                    <span className="ml-2">Enhanced Dashboard</span>
                  </Button>
                </Link>
              )}
            </div>
            
            <Separator className="my-2" />
            
            <div className="p-2 space-y-1">
              {/* Secondary navigation items */}
              <Link href="/about">
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/about') ? 'bg-primary/10 text-primary font-medium' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Info className="h-5 w-5" />
                  <span className="ml-2">About</span>
                </Button>
              </Link>
              
              <Link href="/how-it-works">
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/how-it-works') ? 'bg-primary/10 text-primary font-medium' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Shield className="h-5 w-5" />
                  <span className="ml-2">How It Works</span>
                </Button>
              </Link>
              
              <Link href="/feedback">
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/feedback') ? 'bg-primary/10 text-primary font-medium' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MessageSquare className="h-5 w-5" />
                  <span className="ml-2">Feedback</span>
                </Button>
              </Link>
            </div>
            
            <Separator className="my-2" />
            
            <div className="p-2">
              {user ? (
                <Button 
                  variant="destructive" 
                  className="w-full justify-start"
                  onClick={handleLogout}
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  Log Out
                </Button>
              ) : (
                <Link href="/auth">
                  <Button 
                    className="w-full justify-start"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LogIn className="h-5 w-5 mr-2" />
                    Sign In / Register
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
      
      {/* Mobile action button (floating) */}
      <div className="md:hidden fixed right-5 bottom-20 z-30">
        <Button 
          size="icon" 
          className="h-12 w-12 rounded-full shadow-lg"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
      
      {/* Mobile bottom navigation */}
      <div className="md:hidden">
        <BottomBar />
      </div>
      
      {/* Bottom space for mobile devices */}
      <div className="h-16 md:h-0 block md:hidden" />
    </>
  );
}