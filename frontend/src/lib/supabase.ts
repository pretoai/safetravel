import { createClient } from '@supabase/supabase-js';
import { getEnv } from '../utils/env'

const supabaseUrl = getEnv('VITE_SUPABASE_URL');
const supabaseAnonKey = getEnv('VITE_SUPABASE_ANON_KEY');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Waitlist type definition
export interface WaitlistEntry {
  id?: number;
  created_at?: string;
  email: string;
  name: string;
  is_frequent_traveler: boolean;
} 