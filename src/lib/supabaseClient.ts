import { createClient } from '@supabase/supabase-js';

// Load client-side environment variables
const rawUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://klrclczcahfycfdxzdqs.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtscmNsY3pjYWhmeWNmZHh6ZHFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MTQxOTMsImV4cCI6MjA5NzA5MDE5M30.30ziwSxCgO7ndKXtkLrfOCd1suTMuUY_CHFak0uaSS8';

// Fallback warning in console if keys are missing during development
if (!rawUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase integration: Missing VITE_SUPABASE_URL and/or VITE_SUPABASE_ANON_KEY. ' +
    'Please set these environment variables to connect to your database.'
  );
}

// Ensure the URL is valid, otherwise use placeholder
let supabaseUrl = 'https://placeholder-url.supabase.co';
try {
  if (rawUrl && (rawUrl.startsWith('http://') || rawUrl.startsWith('https://'))) {
    new URL(rawUrl); // validate URL format
    supabaseUrl = rawUrl;
  }
} catch (e) {
  console.warn('Supabase URL is invalid, using fallback placeholder.', e);
}

// Create and export the Supabase Client
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey || 'placeholder-anon-key'
);
