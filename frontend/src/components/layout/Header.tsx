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
  AlertCircle,
  ChevronRight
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
    return location === path ? 'text-primary font-semibold bg-primary/5' : 'text-gray-600 hover:text-primary hover:bg-gray-50';
  };

  // Close mobile menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest('.mobile-menu-container')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Render different header based on authentication status
  return (
    <header className="border-b bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo - always visible */}
          <div className="flex items-center">
            <Link href={isAuthenticated ? '/dashboard' : '/'}>
              <div className="flex items-center cursor-pointer">
                <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-white font-bold text-base sm:text-lg mr-2">
                  P
                </div>
                <span className="font-bold text-lg sm:text-xl">Preto.ai</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - different for logged in/out users */}
          {isAuthenticated ? (
            // For logged-in users, we're removing the nav links from the header
            // They'll be part of a sidebar or dashboard navigation element instead
            <div className="flex-1"></div>
          ) : (
            // Non-logged-in user desktop navigation - now with Benefits and Earn
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/search/all">
                <span className={`${isActive('/search/all')} cursor-pointer transition-colors duration-200`}>Explore</span>
              </Link>
              <Link href="/how-it-works">
                <span className={`${isActive('/how-it-works')} cursor-pointer transition-colors duration-200`}>How It Works</span>
              </Link>
              <Link href="/benefits">
                <span className={`${isActive('/benefits')} cursor-pointer transition-colors duration-200`}>Benefits</span>
              </Link>
              <Link href="/earn">
                <span className={`${isActive('/earn')} cursor-pointer transition-colors duration-200`}>Earn</span>
              </Link>
              <Link href="/forums">
                <span className={`${isActive('/forums')} cursor-pointer transition-colors duration-200`}>Community</span>
              </Link>
              <Link href="/about">
                <span className={`${isActive('/about')} cursor-pointer transition-colors duration-200`}>About</span>
              </Link>
            </nav>
          )}

          {/* Desktop Auth Buttons/User Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Add the waitlist link before the login/signup buttons */}
            <Link
              to="/waitlist"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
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
            className="lg:hidden text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-lg p-2 transition-colors duration-200"
            onClick={toggleMenu}
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu - Enhanced for better UX */}
        {isMenuOpen && (
          <div className="lg:hidden mobile-menu-container">
            <div className="mt-4 pb-4 border-t border-gray-100 pt-4">
              <div className="flex flex-col space-y-1">
                {isAuthenticated ? (
                  // Logged-in user mobile menu - enhanced
                  <>
                    {/* User profile summary for mobile */}
                    <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl mb-4">
                      <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-lg">
                        {user?.name?.[0].toUpperCase() || 'U'}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{user?.name || 'User'}</div>
                        <div className="text-sm text-gray-500">{user?.email || ''}</div>
                      </div>
                    </div>
                    
                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <Link href="/dashboard">
                        <div 
                          className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <Shield className="h-6 w-6 text-primary mb-1" />
                          <span className="text-xs font-medium">Dashboard</span>
                        </div>
                      </Link>
                      <Link href="/safety-alerts">
                        <div 
                          className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <Bell className="h-6 w-6 text-primary mb-1" />
                          <span className="text-xs font-medium">Alerts</span>
                        </div>
                      </Link>
                    </div>
                    
                    {/* Navigation Links */}
                    <div className="space-y-1">
                      <Link href="/enhanced-dashboard">
                        <div 
                          className={`${isActive('/enhanced-dashboard')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <AlertCircle className="h-5 w-5 mr-3" />
                            <span>Enhanced Dashboard</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      
                      <Link href="/profile">
                        <div 
                          className={`${isActive('/profile')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <User className="h-5 w-5 mr-3" />
                            <span>Profile</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      
                      <Link href="/saved">
                        <div 
                          className={`${isActive('/saved')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <BookMarked className="h-5 w-5 mr-3" />
                            <span>Saved Items</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      
                      <Link href="/forums">
                        <div 
                          className={`${isActive('/forums')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <MessageSquare className="h-5 w-5 mr-3" />
                            <span>Community Forum</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      
                      <Link href="/settings">
                        <div 
                          className={`${isActive('/settings')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <Settings className="h-5 w-5 mr-3" />
                            <span>Settings</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                    </div>
                    
                    <div className="h-px bg-gray-200 my-4"></div>
                    
                    <Link href="/help">
                      <div 
                        className={`${isActive('/help')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <div className="flex items-center">
                          <HelpCircle className="h-5 w-5 mr-3" />
                          <span>Help & Support</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </Link>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-center mt-4 py-3"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  // Non-logged-in user mobile menu - now with Benefits and Earn
                  <>
                    {/* Quick Actions for non-logged users */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <Link href="/search/all">
                        <div 
                          className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <Map className="h-6 w-6 text-primary mb-1" />
                          <span className="text-xs font-medium">Explore</span>
                        </div>
                      </Link>
                      <Link href="/forums">
                        <div 
                          className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <MessageSquare className="h-6 w-6 text-primary mb-1" />
                          <span className="text-xs font-medium">Community</span>
                        </div>
                      </Link>
                    </div>
                    {/* Navigation Links */}
                    <div className="space-y-1">
                      <Link href="/how-it-works">
                        <div 
                          className={`${isActive('/how-it-works')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <Info className="h-5 w-5 mr-3" />
                            <span>How It Works</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      <Link href="/benefits">
                        <div 
                          className={`${isActive('/benefits')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <Users className="h-5 w-5 mr-3" />
                            <span>Benefits</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      <Link href="/earn">
                        <div 
                          className={`${isActive('/earn')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <Users className="h-5 w-5 mr-3" />
                            <span>Earn</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      <Link href="/about">
                        <div 
                          className={`${isActive('/about')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <User className="h-5 w-5 mr-3" />
                            <span>About</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                      <Link href="/waitlist">
                        <div 
                          className={`${isActive('/waitlist')} flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="flex items-center">
                            <Users className="h-5 w-5 mr-3" />
                            <span>Join Beta</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </Link>
                    </div>
                    <div className="pt-4">
                      <Link href="/auth">
                        <Button size="sm" className="w-full justify-center py-3">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Join Now
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;