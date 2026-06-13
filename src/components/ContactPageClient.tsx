'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Building,
  GraduationCap
} from 'lucide-react'

interface Course {
  id: string
  title: string
  category: string
}

interface ContactPageClientProps {
  courses: Course[]
}

function ContactForm({ courses }: ContactPageClientProps) {
  const { t } = useLanguage()
  const { showToast } = useToast()
  const searchParams = useSearchParams()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseId: '',
    city: 'Rajkot',
    message: ''
  })

  const [loading, setLoading] = useState(false)

  // Pre-select course from URL query parameter
  useEffect(() => {
    const courseIdParam = searchParams.get('courseId')
    if (courseIdParam) {
      setFormData((prev) => ({ ...prev, courseId: courseIdParam }))
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      showToast('Name is required', 'error')
      return
    }

    // Indian phone validation
    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(formData.phone)) {
      showToast('Please enter a valid 10-digit Indian phone number', 'error')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        showToast(t('submitSuccess'), 'success')
        setFormData({
          name: '',
          phone: '',
          email: '',
          courseId: '',
          city: 'Rajkot',
          message: ''
        })
      } else {
        const err = await response.json()
        showToast(err.error || t('submitError'), 'error')
      }
    } catch (error) {
      showToast(t('submitError'), 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 sm:p-10 rounded-2xl border border-slate-100 shadow-lg relative z-10">
      <h2 className="font-serif text-2xl font-bold text-primary mb-4">Send Us an Inquiry</h2>

      {/* Name */}
      <div className="space-y-1 text-left">
        <label htmlFor="name" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formName')} <span className="text-rose-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Enter your name"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
        />
      </div>

      {/* Phone */}
      <div className="space-y-1 text-left">
        <label htmlFor="phone" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formPhone')} <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-3.5 text-slate-400 text-sm font-semibold">+91</span>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="90992 15815"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-13 pr-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1 text-left">
        <label htmlFor="email" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formEmail')}
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="example@gmail.com"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
        />
      </div>

      {/* Course */}
      <div className="space-y-1 text-left">
        <label htmlFor="courseId" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formCourse')}
        </label>
        <select
          id="courseId"
          value={formData.courseId}
          onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all appearance-none cursor-pointer"
        >
          <option value="">{t('selectCourse')}</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title} ({c.category})
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div className="space-y-1 text-left">
        <label htmlFor="city" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formCity')}
        </label>
        <input
          id="city"
          type="text"
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          placeholder="Rajkot"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
        />
      </div>

      {/* Message */}
      <div className="space-y-1 text-left">
        <label htmlFor="message" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
          {t('formMessage')}
        </label>
        <textarea
          id="message"
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Describe your requirement..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent hover:bg-accent/90 disabled:bg-accent/70 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-1.5 text-sm cursor-pointer"
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{t('formSubmit')}</span>
          </>
        )}
      </button>
    </form>
  )
}

export default function ContactPageClient({ courses }: ContactPageClientProps) {
  const { t } = useLanguage()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl font-extrabold text-primary">{t('contactTitle')}</h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          {t('contactSubtitle')}
        </p>
        <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Info Panel (Left Column) */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="bg-primary text-white rounded-2xl p-8 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-full pointer-events-none"></div>

            <h3 className="font-serif text-xl font-bold border-b border-slate-800 pb-3 flex items-center gap-2">
              <Building className="h-5 w-5 text-accent" />
              <span>Rajkot Head Office</span>
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-relaxed">
                  101, Star Chambers, Harihar Chowk,<br />
                  Yagnik Road, Rajkot, Gujarat - 360001
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm text-slate-300">+91 90992 15815</span>
              </div>

              <div className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm text-slate-300">contact@edutrack.in</span>
              </div>

              <div className="flex gap-3 items-start">
                <Clock className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-sm text-slate-300">
                  <div className="font-medium text-white">Office Hours:</div>
                  <div>Mon - Sat: 8:00 AM - 8:00 PM</div>
                  <div>Sunday: 9:00 AM - 1:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 flex gap-4 items-start shadow-inner">
            <GraduationCap className="h-10 w-10 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-1">
              <h4 className="font-bold text-primary text-sm">Need Directions?</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                We are situated right next to the famous Harihar Chowk on Yagnik Road, one of the central hubs of Rajkot, easily accessible from any part of the city.
              </p>
            </div>
          </div>
        </div>

        {/* Form Panel (Right Column) */}
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg h-96 flex items-center justify-center">Loading form...</div>}>
            <ContactForm courses={courses} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
