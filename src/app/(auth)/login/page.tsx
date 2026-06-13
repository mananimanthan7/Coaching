'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { Lock, Mail, Eye, EyeOff, KeyRound, ShieldAlert } from 'lucide-react'
import { useToast } from '@/context/ToastContext'
import Link from 'next/link'

function LoginForm() {
  const router = useRouter()
  const { showToast } = useToast()
  
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard'
  const errorParam = searchParams.get('error')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  // Handle URL errors
  useEffect(() => {
    if (errorParam === 'CredentialsSignin') {
      showToast('Invalid email or password. Please try again.', 'error')
    } else if (errorParam) {
      showToast('An error occurred during authentication.', 'error')
    }
  }, [errorParam])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.email || !formData.password) {
      showToast('Please enter both email and password.', 'warning')
      return
    }

    setIsSubmitting(true)
    
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
        callbackUrl
      })

      if (result?.error) {
        showToast('Login Failed. Invalid email or password.', 'error')
      } else {
        showToast('Logged in successfully! Welcome back.', 'success')
        router.push(callbackUrl)
        router.refresh()
      }
    } catch (err: any) {
      showToast(err.message || 'Something went wrong during login.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const autofillDemo = () => {
    setFormData({
      email: 'admin@edutrack.in',
      password: 'admin123'
    })
    showToast('Demo Credentials Loaded!', 'info')
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
      {/* Title */}
      <div className="text-center space-y-2">
        <Link href="/" className="font-serif text-3xl font-bold tracking-tight text-primary">
          Edu<span className="text-accent font-sans">Track</span>
        </Link>
        <h2 className="text-xl font-bold text-primary">Admin Portal Sign In</h2>
        <p className="text-xs text-slate-500">Enter your credentials to access the management dashboard.</p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="e.g. admin@edutrack.in"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm transition-all"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
              className="w-full pl-11 pr-11 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 p-0.5 rounded-md focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent hover:bg-accent/90 disabled:bg-accent/70 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Signing In...</span>
            </>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      {/* Demo Auto-fill Section */}
      <div className="border-t border-slate-100 pt-5 space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
          <KeyRound className="w-3.5 h-3.5 text-accent" />
          Quick Demo Credentials
        </p>
        <button
          onClick={autofillDemo}
          className="w-full py-2.5 px-3 rounded-lg border border-accent/20 bg-accent/5 hover:bg-accent/10 text-accent font-semibold text-xs transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          Load Admin Details (admin@edutrack.in)
        </button>
      </div>

      <div className="text-center">
        <Link href="/" className="text-xs text-slate-400 hover:text-primary transition-colors">
          &larr; Back to Public Site
        </Link>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full">
        <Suspense fallback={<div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl h-96 flex items-center justify-center">Loading login portal...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  )
}
