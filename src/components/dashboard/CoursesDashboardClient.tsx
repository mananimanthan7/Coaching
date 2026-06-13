'use client'

import React, { useState } from 'react'
import { useToast } from '@/context/ToastContext'
import { 
  BookOpen, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Calendar,
  X,
  CheckCircle,
  XCircle,
  DollarSign
} from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  duration: string
  fees: number
  category: string
  isActive: boolean
}

interface CoursesDashboardClientProps {
  initialCourses: Course[]
}

export default function CoursesDashboardClient({ initialCourses }: CoursesDashboardClientProps) {
  const { showToast } = useToast()
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [search, setSearch] = useState('')
  
  // Modal State
  const [modalOpen, setModalOpen] = useState(false)
  const [editCourse, setEditCourse] = useState<Course | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [togglingId, setTogglingId] = useState<string | null>(null)

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    duration: '',
    fees: '',
    category: 'JEE',
    isActive: true
  })

  // Open for Create
  const handleOpenCreate = () => {
    setEditCourse(null)
    setFormData({
      title: '',
      slug: '',
      description: '',
      duration: '',
      fees: '',
      category: 'JEE',
      isActive: true
    })
    setModalOpen(true)
  }

  // Open for Edit
  const handleOpenEdit = (course: Course) => {
    setEditCourse(course)
    setFormData({
      title: course.title,
      slug: course.slug,
      description: course.description,
      duration: course.duration,
      fees: course.fees.toString(),
      category: course.category,
      isActive: course.isActive
    })
    setModalOpen(true)
  }

  // Auto-generate slug from title
  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // remove non-word chars
      .replace(/[\s_-]+/g, '-') // replace spaces with hyphens
      .replace(/^-+|-+$/g, '') // remove leading/trailing hyphens

    setFormData(prev => ({ ...prev, title, slug }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim() || !formData.slug.trim() || !formData.duration.trim() || !formData.fees) {
      showToast('All fields are required', 'warning')
      return
    }

    setSubmitting(true)
    try {
      const url = editCourse ? `/api/courses/${editCourse.id}` : '/api/courses'
      const method = editCourse ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const savedCourse = await response.json()
        if (editCourse) {
          setCourses(prev => prev.map(c => c.id === editCourse.id ? savedCourse : c))
          showToast('Course updated successfully!', 'success')
        } else {
          setCourses(prev => [savedCourse, ...prev])
          showToast('Course created successfully!', 'success')
        }
        setModalOpen(false)
      } else {
        const err = await response.json()
        showToast(err.error || 'Failed to save course', 'error')
      }
    } catch (err) {
      showToast('An error occurred while saving', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleActive = async (courseId: string, currentStatus: boolean) => {
    setTogglingId(courseId)
    const nextStatus = !currentStatus
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: nextStatus })
      })

      if (response.ok) {
        const updated = await response.json()
        setCourses(prev => prev.map(c => c.id === courseId ? updated : c))
        showToast(`Course marked as ${nextStatus ? 'Active' : 'Inactive'}`, 'success')
      } else {
        showToast('Failed to toggle status', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setTogglingId(null)
    }
  }

  const handleDelete = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course? Warning: This might cause issues if students are enrolled in this course.')) return
    setTogglingId(courseId)
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setCourses(prev => prev.filter(c => c.id !== courseId))
        showToast('Course deleted successfully', 'success')
      } else {
        showToast('Failed to delete course', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setTogglingId(null)
    }
  }

  const filteredCourses = courses.filter((c) => {
    const query = search.toLowerCase()
    return (
      c.title.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
    )
  })

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6 text-left relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-primary">Courses Management</h1>
          <p className="text-sm text-slate-500">Configure batches, tuition fees, and syllabus details for the public directory.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-accent hover:bg-accent/90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer focus:outline-none"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Add New Course</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search programs by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>
      </div>

      {/* Courses List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-4 px-6">Course Details</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Duration</th>
                <th className="py-4 px-6">Tuition Fees</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-6 max-w-sm">
                      <div className="font-bold text-slate-800 text-sm">{c.title}</div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5" title={c.description}>{c.description}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {c.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-550 font-semibold flex items-center gap-1.5 mt-2 border-0">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{c.duration}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {formatINR(c.fees)}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        disabled={togglingId === c.id}
                        onClick={() => handleToggleActive(c.id, c.isActive)}
                        className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 focus:outline-none ${
                          c.isActive
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 group'
                            : 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600'
                        }`}
                      >
                        {c.isActive ? (
                          <>
                            <CheckCircle className="h-3 w-3 text-emerald-500 group-hover:hidden" />
                            <span className="group-hover:hidden">Active</span>
                            <span className="hidden group-hover:inline">Deactivate</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3 w-3 text-rose-500" />
                            <span>Inactive</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          disabled={togglingId === c.id}
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 text-primary hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-250"
                          title="Edit Course Details"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          disabled={togglingId === c.id}
                          onClick={() => handleDelete(c.id)}
                          className="p-1.5 text-rose-605 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-200"
                          title="Delete Course"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                    No programs configured.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Save Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in duration-200">
            <div className="bg-primary text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-lg font-bold">{editCourse ? 'Edit Course Details' : 'Create New Course'}</h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Title */}
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="course-title" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Course / Batch Title *</label>
                <input
                  id="course-title"
                  type="text"
                  required
                  placeholder="e.g. JEE Main & Advanced - 2 Year"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Slug */}
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="course-slug" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">URL Slug (Auto-generated) *</label>
                <input
                  id="course-slug"
                  type="text"
                  required
                  placeholder="e.g. jee-main-and-advanced-2-year"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label htmlFor="course-category" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Category *</label>
                <select
                  id="course-category"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-850 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer"
                >
                  <option value="JEE">JEE (Mains & Advanced)</option>
                  <option value="NEET">NEET (Medical)</option>
                  <option value="Board">GSEB / CBSE Board</option>
                  <option value="Spoken English">Spoken English</option>
                </select>
              </div>

              {/* Duration */}
              <div className="space-y-1">
                <label htmlFor="course-duration" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Course Duration *</label>
                <input
                  id="course-duration"
                  type="text"
                  required
                  placeholder="e.g. 1 Year, 6 Months"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Fees */}
              <div className="space-y-1">
                <label htmlFor="course-fees" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Tuition Fees (₹) *</label>
                <input
                  id="course-fees"
                  type="number"
                  required
                  placeholder="e.g. 45000"
                  value={formData.fees}
                  onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Active */}
              <div className="flex items-center gap-2 mt-6 pl-2">
                <input
                  id="course-active"
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="h-4.5 w-4.5 rounded border-slate-300 text-accent focus:ring-accent accent-accent cursor-pointer"
                />
                <label htmlFor="course-active" className="text-xs font-semibold text-slate-700 cursor-pointer">Publish as Active Batch</label>
              </div>

              {/* Description */}
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="course-desc" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Description *</label>
                <textarea
                  id="course-desc"
                  required
                  rows={3}
                  placeholder="Detailed course description, schedules, target year..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-850 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent resize-none"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex gap-3 sm:col-span-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-655 font-semibold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-accent hover:bg-accent/90 disabled:bg-accent/70 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="h-4 w-4" />
                      <span>{editCourse ? 'Update Course' : 'Publish Course'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
