import React from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Map, Info, User, BookMarked, Shield, MessageSquare, Bell } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const MobileNavigation: React.FC = () => {
  const [location] = useLocation();
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const isActive = (path: string) => {
    return location === path ? 'text-primary' : 'text-gray-600';
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t py-2 z-30 shadow-lg">
      <div className="flex justify-around items-center">
        {isAuthenticated ? (
          // Logged-in user navigation
          <>
            <Link href="/dashboard">
              <div className="flex flex-col items-center cursor-pointer">
                <Shield className={`h-6 w-6 ${isActive('/dashboard')}`} />
                <span className={`text-xs mt-1 ${isActive('/dashboard')}`}>Dashboard</span>
              </div>
            </Link>
            
            <Link href="/search/all">
              <div className="flex flex-col items-center cursor-pointer">
                <Map className={`h-6 w-6 ${isActive('/search/all')}`} />
                <span className={`text-xs mt-1 ${isActive('/search/all')}`}>Explore</span>
              </div>
            </Link>
            
            <Link href="/forums">
              <div className="flex flex-col items-center cursor-pointer">
                <MessageSquare className={`h-6 w-6 ${isActive('/forums')}`} />
                <span className={`text-xs mt-1 ${isActive('/forums')}`}>Forums</span>
              </div>
            </Link>
            
            <Link href="/safety-alerts">
              <div className="flex flex-col items-center cursor-pointer">
                <Bell className={`h-6 w-6 ${isActive('/safety-alerts')}`} />
                <span className={`text-xs mt-1 ${isActive('/safety-alerts')}`}>Alerts</span>
              </div>
            </Link>
            
            <Link href="/saved">
              <div className="flex flex-col items-center cursor-pointer">
                <BookMarked className={`h-6 w-6 ${isActive('/saved')}`} />
                <span className={`text-xs mt-1 ${isActive('/saved')}`}>Saved</span>
              </div>
            </Link>
            
            <Link href="/profile">
              <div className="flex flex-col items-center cursor-pointer">
                <User className={`h-6 w-6 ${isActive('/profile')}`} />
                <span className={`text-xs mt-1 ${isActive('/profile')}`}>Profile</span>
              </div>
            </Link>
          </>
        ) : (
          // Non-logged-in user navigation
          <>
            <Link href="/">
              <div className="flex flex-col items-center cursor-pointer">
                <Home className={`h-6 w-6 ${isActive('/')}`} />
                <span className={`text-xs mt-1 ${isActive('/')}`}>Home</span>
              </div>
            </Link>
            
            <Link href="/search/all">
              <div className="flex flex-col items-center cursor-pointer">
                <Map className={`h-6 w-6 ${isActive('/search/all')}`} />
                <span className={`text-xs mt-1 ${isActive('/search/all')}`}>Explore</span>
              </div>
            </Link>
            
            <Link href="/how-it-works">
              <div className="flex flex-col items-center cursor-pointer">
                <Info className={`h-6 w-6 ${isActive('/how-it-works')}`} />
                <span className={`text-xs mt-1 ${isActive('/how-it-works')}`}>How It Works</span>
              </div>
            </Link>
            
            <Link href="/feedback">
              <div className="flex flex-col items-center cursor-pointer">
                <MessageSquare className={`h-6 w-6 ${isActive('/feedback')}`} />
                <span className={`text-xs mt-1 ${isActive('/feedback')}`}>Feedback</span>
              </div>
            </Link>
            
            <Link href="/auth">
              <div className="flex flex-col items-center cursor-pointer">
                <User className={`h-6 w-6 ${isActive('/auth')}`} />
                <span className={`text-xs mt-1 ${isActive('/auth')}`}>Sign In</span>
              </div>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default MobileNavigation;