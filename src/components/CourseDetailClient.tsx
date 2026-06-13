'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import {
  Calendar,
  Tag,
  MapPin,
  Send,
  CheckCircle,
  FileText,
  BadgeAlert,
  ArrowLeft
} from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  duration: string
  fees: number
  category: string
}

interface CourseDetailClientProps {
  course: Course
}

export default function CourseDetailClient({ course }: CourseDetailClientProps) {
  const { t } = useLanguage()
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseId: course.id,
    city: 'Rajkot',
    message: `Inquiring about ${course.title} batch details.`
  })

  const [loading, setLoading] = useState(false)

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
          courseId: course.id,
          city: 'Rajkot',
          message: `Inquiring about ${course.title} batch details.`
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

  // Generate dynamic syllabus based on category
  const getSyllabus = (category: string) => {
    const defaultSyllabus = [
      { unit: 'Module 1', title: 'Fundamentals & Introduction', topics: ['Basic concepts', 'Terminologies', 'Key foundations'] },
      { unit: 'Module 2', title: 'Intermediate Core Applications', topics: ['Core implementations', 'Case studies', 'Weekly assignments'] },
      { unit: 'Module 3', title: 'Advanced Topics & Mock Prep', topics: ['Advanced strategies', 'Doubt solving', 'Full mock assessments'] }
    ]

    const sy = {
      'JEE': [
        { unit: 'Physics', title: 'Mechanics, Electrodynamics & Modern Physics', topics: ['Kinematics & Newton\'s Laws', 'Rotational Dynamics', 'Electrostatics & Current Electricity', 'Semiconductors & Nuclear Physics'] },
        { unit: 'Chemistry', title: 'Physical, Organic & Inorganic Chemistry', topics: ['Atomic Structure & Thermodynamics', 'Chemical & Ionic Equilibrium', 'Hydrocarbons & Carbonyl Compounds', 'Coordination Compounds & Periodic Table'] },
        { unit: 'Mathematics', title: 'Calculus, Algebra, Coordinate Geometry & Vectors', topics: ['Limits, Continuity & Integration', 'Matrices, Determinants & Probability', 'Conic Sections & Straight Lines', '3D Geometry & Vector Algebra'] }
      ],
      'NEET': [
        { unit: 'Biology', title: 'Botany & Zoology (Human & Plant Systems)', topics: ['Cell Structure & Division', 'Plant Physiology & Photosynthesis', 'Human Physiology & Digestion', 'Genetics, Evolution & Ecology'] },
        { unit: 'Physics', title: 'Basic Math, Mechanics & Optics', topics: ['Kinematics & Laws of Motion', 'Thermodynamics & Kinetic Theory', 'Wave Optics & Ray Optics', 'Electrons & Photons'] },
        { unit: 'Chemistry', title: 'General Organic & Physical Chemistry', topics: ['Mole Concept & Chemical Kinetics', 'Solutions & Electrochemistry', 'Isomerism & Named Reactions', 'p-Block & d-Block Elements'] }
      ],
      'Board': [
        { unit: 'Mathematics', title: 'Secondary Level Calculus & Algebra', topics: ['Real Numbers & Polynomials', 'Quadratic Equations & AP', 'Trigonometry & Heights', 'Statistics & Surface Areas'] },
        { unit: 'Science', title: 'Physics, Chemistry & Biology Basics', topics: ['Chemical Reactions & Acids', 'Metals & Carbon Compounds', 'Life Processes & Control System', 'Light Reflection & Electricity'] },
        { unit: 'English & Grammar', title: 'Reading, Writing & Grammar Modules', topics: ['Tenses & Passive Voice', 'Direct-Indirect Speech', 'Letter & Essay Writing', 'Literature Prose & Poetry Recitation'] }
      ],
      'Spoken English': [
        { unit: 'Phase 1', title: 'Grammar Foundations & Pronunciation', topics: ['Sentence Construction & Tenses', 'Vocabulary Building & Synonyms', 'Accent Neutralization', 'Common Errors correction'] },
        { unit: 'Phase 2', title: 'Conversational Fluency & Listening Skills', topics: ['Roleplay & Real-life situations', 'Idioms & Everyday Phrases', 'Telephone Etiquette', 'Active Listening exercises'] },
        { unit: 'Phase 3', title: 'Public Speaking & Personality Development', topics: ['Debates & Group Discussions', 'Body Language & Eye Contact', 'Interview Cracking Tips', 'Presentation Skills'] }
      ]
    }

    return sy[category as keyof typeof sy] || defaultSyllabus
  }

  const syllabus = getSyllabus(course.category)

  // Format currency in Indian Rupees
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Back to courses */}
      <div>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to All Courses</span>
        </Link>
      </div>

      {/* Main Course Info Header Card */}
      <div className="bg-primary text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-bl-full pointer-events-none"></div>
        <div className="relative z-10 space-y-6">
          <span className="bg-accent/20 border border-accent/40 text-accent text-xs font-semibold px-3.5 py-1 rounded-full uppercase tracking-wider">
            {course.category} Program
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {course.title} Coaching
          </h1>
          <p className="text-slate-350 text-base max-w-3xl leading-relaxed">
            {course.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Duration</div>
              <div className="mt-1 text-lg font-bold flex items-center gap-1.5">
                <Calendar className="h-5 w-5 text-accent" />
                <span>{course.duration}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Tuition Fees</div>
              <div className="mt-1 text-lg font-bold text-accent">
                {formatINR(course.fees)}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Location</div>
              <div className="mt-1 text-base font-semibold text-slate-205 flex items-center gap-1">
                <MapPin className="h-4.5 w-4.5 text-slate-400" />
                <span>Yagnik Road, Rajkot</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Syllabus & Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Syllabus Section (Left Column) */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-serif text-2xl font-bold text-primary flex items-center gap-2 border-b border-slate-200 pb-3">
            <FileText className="h-6 w-6 text-accent" />
            <span>Course Syllabus & Curriculum</span>
          </h2>

          <div className="space-y-6">
            {syllabus.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-primary/5 text-primary text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider">
                    {item.unit}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">EduTrack Material Included</span>
                </div>
                <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.topics.map((topic, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Info & Enrollment Card (Right Column) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 space-y-6 scroll-mt-24" id="inquiry-form">
            <div className="text-center space-y-2 border-b border-slate-100 pb-4">
              <h3 className="font-serif text-2xl font-bold text-primary">Inquire About This Batch</h3>
              <p className="text-slate-500 text-xs">
                Fill in your details below, and our counsel team will call you back.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Your full name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1 text-left">
                <label htmlFor="phone" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  {t('formPhone')} <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400 text-sm font-semibold">+91</span>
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
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Any specific question?"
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
                    <span>Submit Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
