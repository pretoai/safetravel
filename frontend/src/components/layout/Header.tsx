import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { 
  Menu, 
  X, 
  Search, 
  Map, 
  Info, 
  User, 
  BookMarked,
  LogIn,
  MessageSquare,
  UserPlus,
  LogOut,
  Shield,
  Bell,
  HelpCircle,
  Settings,
  Users,
  AlertCircle
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import RealTimeAlerts from '@/components/safety/RealTimeAlerts';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  const isAuthenticated = !!user;
  const [, setLocation] = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logoutMutation.mutate();
    setLocation('/');
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location === path ? 'text-primary font-semibold' : 'text-gray-600 hover:text-primary';
  };

  // Render different header based on authentication status
  return (
    <header className="border-b bg-white shadow-sm sticky top-0 z-30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - always visible */}
          <div className="flex items-center">
            <Link href={isAuthenticated ? '/dashboard' : '/'}>
              <div className="flex items-center cursor-pointer">
                <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-2">
                  P
                </div>
                <span className="font-bold text-xl">Preto.ai</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - different for logged in/out users */}
          {isAuthenticated ? (
            // For logged-in users, we're removing the nav links from the header
            // They'll be part of a sidebar or dashboard navigation element instead
            <div className="flex-1"></div>
          ) : (
            // Non-logged-in user desktop navigation - simplified
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/search/all">
                <span className={`${isActive('/search/all')} cursor-pointer`}>Explore</span>
              </Link>
              <Link href="/forums">
                <span className={`${isActive('/forums')} cursor-pointer`}>Community</span>
              </Link>
              <Link href="/how-it-works">
                <span className={`${isActive('/how-it-works')} cursor-pointer`}>How It Works</span>
              </Link>
              <Link href="/about">
                <span className={`${isActive('/about')} cursor-pointer`}>About</span>
              </Link>
            </nav>
          )}

          {/* Desktop Auth Buttons/User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Add the waitlist link before the login/signup buttons */}
            <Link
              to="/waitlist"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Join Beta
            </Link>
            
            {isAuthenticated ? (
              // Logged-in user controls
              <div className="flex items-center space-x-3">
                {/* Safety Alerts */}
                <RealTimeAlerts />

                {/* Saved Items */}
                <Link href="/saved">
                  <Button variant="ghost" size="icon">
                    <BookMarked className="h-5 w-5" />
                  </Button>
                </Link>

                {/* User Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="rounded-full pl-2 pr-3 py-1">
                      <div className="h-7 w-7 rounded-full bg-primary/20 mr-2 flex items-center justify-center text-primary font-medium">
                        {user?.name?.[0].toUpperCase() || 'U'}
                      </div>
                      <span className="font-medium">{user?.name?.split(' ')[0] || 'User'}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href="/enhanced-dashboard">
                      <DropdownMenuItem className="cursor-pointer">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        <span>Enhanced Dashboard</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/profile">
                      <DropdownMenuItem className="cursor-pointer">
                        <User className="h-4 w-4 mr-2" />
                        <span>Profile</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/saved">
                      <DropdownMenuItem className="cursor-pointer">
                        <BookMarked className="h-4 w-4 mr-2" />
                        <span>Saved Items</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/forums">
                      <DropdownMenuItem className="cursor-pointer">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        <span>Community Forum</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/safety-alerts">
                      <DropdownMenuItem className="cursor-pointer">
                        <Bell className="h-4 w-4 mr-2" />
                        <span>Safety Alerts</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/settings">
                      <DropdownMenuItem className="cursor-pointer">
                        <Settings className="h-4 w-4 mr-2" />
                        <span>Settings</span>
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <Link href="/help">
                      <DropdownMenuItem className="cursor-pointer">
                        <HelpCircle className="h-4 w-4 mr-2" />
                        <span>Help & Support</span>
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      <span>Log Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              // Non-logged-in user controls
              <>
                <Link href="/auth">
                  <Button size="sm" className="rounded-full">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Join Now
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu - different for logged in/out users */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-3">
              {isAuthenticated ? (
                // Logged-in user mobile menu - simplified to just show user profile options
                <>
                  {/* User profile summary for mobile */}
                  <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg mb-2">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-lg">
                      {user?.name?.[0].toUpperCase() || 'U'}
                    </div>
                    <div>
                      <div className="font-medium">{user?.name || 'User'}</div>
                      <div className="text-xs text-gray-500">{user?.email || ''}</div>
                    </div>
                  </div>
                  
                  <Link href="/dashboard">
                    <div 
                      className={`${isActive('/dashboard')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Shield className="h-5 w-5 mr-2" />
                      Dashboard
                    </div>
                  </Link>
                  
                  <Link href="/enhanced-dashboard">
                    <div 
                      className={`${isActive('/enhanced-dashboard')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <AlertCircle className="h-5 w-5 mr-2" />
                      Enhanced Dashboard
                    </div>
                  </Link>
                  
                  <Link href="/profile">
                    <div 
                      className={`${isActive('/profile')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="h-5 w-5 mr-2" />
                      Profile
                    </div>
                  </Link>
                  
                  <Link href="/saved">
                    <div 
                      className={`${isActive('/saved')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <BookMarked className="h-5 w-5 mr-2" />
                      Saved Items
                    </div>
                  </Link>
                  
                  <Link href="/forums">
                    <div 
                      className={`${isActive('/forums')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <MessageSquare className="h-5 w-5 mr-2" />
                      Community Forum
                    </div>
                  </Link>
                  
                  <Link href="/safety-alerts">
                    <div 
                      className={`${isActive('/safety-alerts')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Bell className="h-5 w-5 mr-2" />
                      Safety Alerts
                    </div>
                  </Link>
                  
                  <Link href="/settings">
                    <div 
                      className={`${isActive('/settings')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Settings className="h-5 w-5 mr-2" />
                      Settings
                    </div>
                  </Link>
                  
                  <div className="h-px bg-gray-200 my-1"></div>
                  
                  <Link href="/help">
                    <div 
                      className={`${isActive('/help')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <HelpCircle className="h-5 w-5 mr-2" />
                      Help & Support
                    </div>
                  </Link>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-center mt-2"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                // Non-logged-in user mobile menu - simplified
                <>

                  
                  <Link href="/search/all">
                    <div 
                      className={`${isActive('/search/all')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Map className="h-5 w-5 mr-2" />
                      Explore
                    </div>
                  </Link>
                  
                  <Link href="/forums">
                    <div 
                      className={`${isActive('/forums')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <MessageSquare className="h-5 w-5 mr-2" />
                      Community
                    </div>
                  </Link>
                  
                  <Link href="/how-it-works">
                    <div 
                      className={`${isActive('/how-it-works')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Info className="h-5 w-5 mr-2" />
                      How It Works
                    </div>
                  </Link>
                  
                  <Link href="/about">
                    <div 
                      className={`${isActive('/about')} flex items-center py-2 cursor-pointer`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="h-5 w-5 mr-2" />
                      About
                    </div>
                  </Link>
                  
                  <div className="pt-2 flex flex-col space-y-2">
                    <Link href="/auth">
                      <Button size="sm" className="w-full justify-center">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Join Now
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;