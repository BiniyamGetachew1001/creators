// src/app/auth/components/AuthForm.tsx
'use client'

import { useState } from 'react'
import { login, signup } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [formKey, setFormKey] = useState(0) // Used to reset form state

  const handleSubmit = async (formData: FormData) => {
    const action = isSignUp ? signup : login
    const result = await action(formData)

    if (result?.error) {
      toast.error(result.error)
    } else if (result?.message) {
      toast.success(result.message)
      // Reset the form fields after successful signup submission
      setFormKey(prevKey => prevKey + 1)
    }
    // For login, the redirect is handled by the server action
  }

  return (
    <div>
      <form key={formKey} action={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="m@example.com" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required minLength={6} />
        </div>
        <Button type="submit" className="w-full">
          {isSignUp ? 'Sign Up' : 'Log In'}
        </Button>
      </form>
      <div className="mt-4 text-center text-sm">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}
        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="underline ml-1"
        >
          {isSignUp ? 'Log In' : 'Sign Up'}
        </button>
      </div>
    </div>
  )
}