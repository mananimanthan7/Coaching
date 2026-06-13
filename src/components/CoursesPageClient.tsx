'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { Calendar, Tag, Info, ArrowRight, Search } from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  duration: string
  fees: number
  category: string
}

interface CoursesPageClientProps {
  initialCourses: Course[]
}

export default function CoursesPageClient({ initialCourses }: CoursesPageClientProps) {
  const { t } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const categories = ['All', 'JEE', 'NEET', 'Board', 'Spoken English']

  const filteredCourses = initialCourses.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Format currency in Indian Rupees
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl font-extrabold text-primary">Our Academic Programs</h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          High-performance batches coached by premium educators in Rajkot. Choose a program tailored to your goals.
        </p>
        <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-slate-50 hover:bg-slate-105 text-slate-600 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute left-3 top-3 text-slate-400">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="Search programs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    <span>{course.category}</span>
                  </span>
                  <span className="text-sm font-semibold text-slate-500 flex items-center gap-1">
                    <Calendar className="h-4 w-4" /> {course.duration}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-650 line-clamp-3 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold uppercase">Total Tuition Fees</span>
                    <div className="text-xl font-bold text-primary">{formatINR(course.fees)}</div>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="text-slate-500 hover:text-primary transition-colors p-2 rounded-lg hover:bg-slate-150 flex items-center gap-1 text-sm font-medium"
                    title="View Course Details"
                  >
                    <Info className="h-4 w-4" />
                    <span>Syllabus</span>
                  </Link>
                </div>
                
                <Link
                  href={`/contact?courseId=${course.id}`}
                  className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-2.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5 text-sm cursor-pointer"
                >
                  <span>Inquire / Enroll</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <p className="text-slate-400 text-sm">No programs found matching the filters.</p>
        </div>
      )}
    </div>
  )
}
