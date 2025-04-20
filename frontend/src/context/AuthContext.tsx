import { useAuth } from '@/hooks/use-auth';

// This file is kept for backward compatibility, but the actual implementation
// has been moved to client/src/hooks/use-auth.tsx
// All components should now import useAuth from '@/hooks/use-auth' instead

// Export the useAuth hook from the new location to maintain backward compatibility
export { useAuth };

import React, { useState, useEffect, useCallback } from 'react';
import { User } from './types';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch('/api/auth/check');
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};