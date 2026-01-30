/**
 * Supabase Client (Browser)
 * 
 * This module creates a singleton Supabase client for client-side use.
 * It uses the anon key which is safe to expose in the browser.
 * 
 * Security notes:
 * - The anon key is public and safe for client-side code
 * - Row Level Security (RLS) in Supabase protects data
 * - Never expose the service role key in client code
 */

import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Environment variables (NEXT_PUBLIC_ prefix exposes to browser)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. " +
    "Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY"
  );
}

// Create a singleton instance for the browser
let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        // Store session in localStorage (default)
        persistSession: true,
        // Automatically refresh token before expiry
        autoRefreshToken: true,
        // Detect session from URL (for OAuth callbacks)
        detectSessionInUrl: true,
      },
    });
  }
  return supabaseInstance;
}

// Export a default instance for convenience
export const supabase = getSupabaseClient();

// Type definitions for database schema (extend as needed)
export interface Database {
  public: {
    Tables: {
      user_roles: {
        Row: {
          id: string;
          user_id: string;
          role: "OWNER" | "ADMIN" | "DEVELOPER" | "VIEWER";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          role: "OWNER" | "ADMIN" | "DEVELOPER" | "VIEWER";
        };
        Update: {
          role?: "OWNER" | "ADMIN" | "DEVELOPER" | "VIEWER";
        };
      };
    };
  };
}
