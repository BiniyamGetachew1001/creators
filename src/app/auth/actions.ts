// src/app/auth/actions.ts
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    // Return a generic error to avoid leaking information
    return { error: 'Could not authenticate user. Please check your credentials.' }
  }

  revalidatePath('/', 'layout') // Revalidate all data
  redirect('/account') // Redirect to the user's account page
}

export async function signup(formData: FormData) {
  const supabase = createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // You can add email confirmation redirect if you have it set up in Supabase
      // emailRedirectTo: `${origin}/auth/callback`,
    },
  })

  if (error) {
    console.error('Signup Error:', error)
    return { error: 'Could not sign up user. This email may already be in use.' }
  }
  
  // Return a success message instead of redirecting, as user needs to confirm their email
  return { message: 'Check your email to continue the sign up process.' }
}