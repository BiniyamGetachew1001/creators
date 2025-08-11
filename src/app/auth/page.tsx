// src/app/auth/page.tsx
import { AuthForm } from './components/AuthForm'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function AuthPage() {
  const supabase = createClient()

  const { data: { session } } = await supabase.auth.getSession()

  // If the user is already logged in, redirect them to their account page
  if (session) {
    redirect('/account')
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center">Welcome to Creators Club</h1>
        <p className="text-center text-gray-500">
          {/* A small descriptive text */}
          Sign in to your account or create a new one to join the club.
        </p>
        <AuthForm />
      </div>
    </div>
  )
}