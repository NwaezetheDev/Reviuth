/**
 * Auth Callback Route
 * 
 * Handles OAuth and magic link callbacks from Supabase.
 * Exchanges the code for a session and redirects to the appropriate page.
 */

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = searchParams.get("redirectTo") || "/dashboard";
  const error = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");

  // Handle errors from OAuth providers
  if (error) {
    console.error("Auth callback error:", error, errorDescription);
    return NextResponse.redirect(
      `${origin}/auth/login?error=${encodeURIComponent(
        errorDescription || error
      )}`
    );
  }

  if (code) {
    const supabase = await createServerSupabaseClient();
    
    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
    
    if (exchangeError) {
      console.error("Code exchange error:", exchangeError);
      return NextResponse.redirect(
        `${origin}/auth/login?error=${encodeURIComponent(exchangeError.message)}`
      );
    }

    // Successfully authenticated, redirect to intended destination
    return NextResponse.redirect(`${origin}${redirectTo}`);
  }

  // No code provided, redirect to login
  return NextResponse.redirect(`${origin}/auth/login`);
}
