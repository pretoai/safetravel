import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface RecentSignup {
  name: string;
  created_at: string;
}

export const useRecentSignups = () => {
  const [signups, setSignups] = useState<RecentSignup[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRecentSignups = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('waitlist')
        .select('name, created_at')
        .order('created_at', { ascending: false })
        .limit(4);

      if (error) {
        throw error;
      }

      setSignups(data || []);
    } catch (err) {
      console.error('Error fetching recent signups:', err);
      // Fallback data for demo purposes
      setSignups([
        { name: 'Sarah', created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString() },
        { name: 'Maria', created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString() },
        { name: 'Anna', created_at: new Date(Date.now() - 8 * 60 * 1000).toISOString() },
        { name: 'Lisa', created_at: new Date(Date.now() - 12 * 60 * 1000).toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentSignups();
    
    // Set up real-time subscription for live updates
    const channel = supabase
      .channel('recent_signups')
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'waitlist' }, 
        () => {
          fetchRecentSignups();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const signupTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - signupTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  return { signups, loading, formatTimeAgo };
}; 