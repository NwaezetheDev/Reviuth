/**
 * Supabase Client (Browser)
 * 
 * This module creates a Supabase client for client-side use with cookie-based sessions.
 * Uses @supabase/ssr for proper Next.js App Router integration.
 * 
 * Security notes:
 * - The anon key is public and safe for client-side code
 * - Row Level Security (RLS) in Supabase protects data
 * - Never expose the service role key in client code
 */

import { createBrowserClient } from "@supabase/ssr";

// Environment variables (NEXT_PUBLIC_ prefix exposes to browser)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Create a browser client that uses cookies for session storage
// This ensures sessions are synced between client and server (middleware)
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

// Export a default instance for convenience
export const supabase = createClient();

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
