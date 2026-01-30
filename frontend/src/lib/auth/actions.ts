/**
 * Authentication Actions
 * 
 * Server actions for authentication operations.
 * These run on the server and can safely access cookies.
 */

"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { SignUpCredentials, SignInCredentials, AuthResponse, UserRole } from "./types";

/**
 * Sign up a new user with email and password
 */
export async function signUp(credentials: SignUpCredentials): Promise<AuthResponse> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        full_name: credentials.fullName,
      },
    },
  });

  if (error) {
    return {
      success: false,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }

  // If email confirmation is required, user won't have a session yet
  if (data.user && !data.session) {
    return {
      success: true,
      user: data.user,
      error: {
        message: "Please check your email to confirm your account.",
        code: "EMAIL_CONFIRMATION_REQUIRED",
      },
    };
  }

  revalidatePath("/", "layout");
  
  return {
    success: true,
    user: data.user ?? undefined,
    session: data.session ?? undefined,
  };
}

/**
 * Sign in with email and password
 */
export async function signIn(credentials: SignInCredentials): Promise<AuthResponse> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    return {
      success: false,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }

  revalidatePath("/", "layout");

  return {
    success: true,
    user: data.user ?? undefined,
    session: data.session ?? undefined,
  };
}

/**
 * Sign in with OAuth provider (Google, GitHub, etc.)
 */
export async function signInWithOAuth(provider: "google" | "github") {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return { success: false, error: { message: error.message } };
  }

  if (data.url) {
    redirect(data.url);
  }

  return { success: false, error: { message: "No redirect URL returned" } };
}

/**
 * Sign in with magic link (passwordless)
 */
export async function signInWithMagicLink(email: string): Promise<AuthResponse> {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return {
      success: false,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }

  return {
    success: true,
    error: {
      message: "Check your email for the magic link!",
      code: "MAGIC_LINK_SENT",
    },
  };
}

/**
 * Sign out the current user
 */
export async function signOut() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

/**
 * Get the current user's role from the database
 */
export async function getUserRole(userId: string): Promise<UserRole | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .single();

  if (error || !data) {
    // Default to VIEWER if no role is set
    return "VIEWER";
  }

  return data.role as UserRole;
}

/**
 * Get current authenticated user with role
 */
export async function getCurrentUser() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const role = await getUserRole(user.id);

  return {
    ...user,
    role,
  };
}
