'use client'

import React, { useState } from 'react'
import { useToast } from '@/context/ToastContext'
import { 
  Inbox, 
  Search, 
  Trash2, 
  CheckSquare, 
  UserPlus, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  X,
  AlertCircle
} from 'lucide-react'

interface Course {
  id: string
  title: string
  fees: number
  duration: string
}

interface Inquiry {
  id: string
  name: string
  phone: string
  email: string | null
  city: string
  message: string | null
  status: 'NEW' | 'CONTACTED' | 'CONVERTED'
  courseId: string | null
  createdAt: string
}

interface LeadsDashboardClientProps {
  initialInquiries: Inquiry[]
  courses: Course[]
}

export default function LeadsDashboardClient({ initialInquiries, courses }: LeadsDashboardClientProps) {
  const { showToast } = useToast()
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'NEW' | 'CONTACTED' | 'CONVERTED'>('ALL')
  const [loadingId, setLoadingId] = useState<string | null>(null)
  
  // Convert Modal state
  const [convertModal, setConvertModal] = useState<Inquiry | null>(null)
  const [converting, setConverting] = useState(false)
  const [joinDate, setJoinDate] = useState(new Date().toISOString().split('T')[0])

  const courseMap = new Map(courses.map(c => [c.id, c]))

  const handleUpdateStatus = async (id: string, newStatus: 'NEW' | 'CONTACTED' | 'CONVERTED') => {
    setLoadingId(id)
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        const updated = await response.json()
        setInquiries(prev => prev.map(inq => inq.id === id ? updated : inq))
        showToast(`Status updated to ${newStatus}`, 'success')
      } else {
        showToast('Failed to update status', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setLoadingId(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return
    setLoadingId(id)
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setInquiries(prev => prev.filter(inq => inq.id !== id))
        showToast('Inquiry deleted successfully', 'success')
      } else {
        showToast('Failed to delete inquiry', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setLoadingId(null)
    }
  }

  const handleConvertStudent = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!convertModal) return
    
    setConverting(true)
    try {
      // 1. Create student record
      const studentResponse = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: convertModal.name,
          phone: convertModal.phone,
          email: convertModal.email,
          address: `${convertModal.city}, Gujarat`,
          courseId: convertModal.courseId,
          joinDate: new Date(joinDate),
          isActive: true
        })
      })

      if (!studentResponse.ok) {
        const err = await studentResponse.json()
        throw new Error(err.error || 'Failed to create student')
      }

      const createdStudent = await studentResponse.json()

      // 2. Mark inquiry as CONVERTED
      await fetch(`/api/inquiries/${convertModal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'CONVERTED' })
      })

      // 3. Create initial fee record for student (standard tuition fee from course)
      const selectedCourse = courseMap.get(convertModal.courseId || '')
      const courseFeeAmount = selectedCourse ? selectedCourse.fees : 0
      
      const oneMonthFromNow = new Date()
      oneMonthFromNow.setMonth(oneMonthFromNow.getMonth() + 1)

      await fetch('/api/fees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: createdStudent.id,
          amount: courseFeeAmount,
          dueDate: oneMonthFromNow,
          status: 'PENDING'
        })
      })

      // Refresh inquiries local state
      setInquiries(prev => prev.map(inq => inq.id === convertModal.id ? { ...inq, status: 'CONVERTED' } : inq))
      
      showToast(`${convertModal.name} successfully converted to student!`, 'success')
      setConvertModal(null)
    } catch (err: any) {
      showToast(err.message || 'Failed to convert lead to student', 'error')
    } finally {
      setConverting(false)
    }
  }

  // Filtered inquiries list
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'ALL' || inq.status === statusFilter
    const matchesSearch = 
      inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.phone.includes(search) ||
      (inq.email && inq.email.toLowerCase().includes(search.toLowerCase())) ||
      inq.city.toLowerCase().includes(search.toLowerCase())
    
    return matchesStatus && matchesSearch
  })

  // Date Formatter
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-primary">Leads Management</h1>
        <p className="text-sm text-slate-500">Track and respond to inquiries submitted by prospective students.</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search leads by name, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {(['ALL', 'NEW', 'CONTACTED', 'CONVERTED'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-accent border-accent text-white shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Contact Info</th>
                <th className="py-4 px-6">Course Intended</th>
                <th className="py-4 px-6">Message</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredInquiries.length > 0 ? (
                filteredInquiries.map((inq) => {
                  const intendedCourse = courseMap.get(inq.courseId || '')
                  return (
                    <tr key={inq.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-800">{inq.name}</div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="h-3 w-3" />
                          <span>Submitted: {formatDate(inq.createdAt)}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 space-y-1">
                        <div className="text-xs text-slate-700 flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          <span>+91 {inq.phone}</span>
                        </div>
                        {inq.email && (
                          <div className="text-xs text-slate-550 flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-slate-400" />
                            <span>{inq.email}</span>
                          </div>
                        )}
                        <div className="text-xs text-slate-550 flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          <span>{inq.city}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        {intendedCourse ? (
                          <span className="font-semibold text-slate-750">{intendedCourse.title}</span>
                        ) : (
                          <span className="text-slate-400 text-xs italic">General Inquiry</span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-xs text-slate-650 line-clamp-2 max-w-xs leading-relaxed" title={inq.message || ''}>
                          {inq.message || <span className="text-slate-400 italic">No message provided.</span>}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          inq.status === 'NEW'
                            ? 'bg-blue-50 border-blue-200 text-blue-600'
                            : inq.status === 'CONTACTED'
                            ? 'bg-amber-50 border-amber-200 text-amber-600'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                        }`}>
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {inq.status === 'NEW' && (
                            <button
                              disabled={loadingId === inq.id}
                              onClick={() => handleUpdateStatus(inq.id, 'CONTACTED')}
                              className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors border border-transparent hover:border-amber-200"
                              title="Mark as Contacted"
                            >
                              <CheckSquare className="h-4 w-4" />
                            </button>
                          )}
                          {inq.status !== 'CONVERTED' && (
                            <button
                              disabled={loadingId === inq.id || !inq.courseId}
                              onClick={() => setConvertModal(inq)}
                              className={`p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-transparent hover:border-emerald-200 ${!inq.courseId ? 'opacity-40 cursor-not-allowed' : ''}`}
                              title={inq.courseId ? "Convert to Enrolled Student" : "Course selection required to convert"}
                            >
                              <UserPlus className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            disabled={loadingId === inq.id}
                            onClick={() => handleDelete(inq.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-200"
                            title="Delete Inquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                    No leads found matching the filter query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Convert to Student Modal */}
      {convertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in duration-200">
            <div className="bg-primary text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-lg font-bold">Convert Lead to Student</h3>
              </div>
              <button
                onClick={() => setConvertModal(null)}
                className="text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleConvertStudent} className="p-6 space-y-4">
              <div className="flex gap-4 items-start bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-xs text-slate-650 leading-relaxed">
                  This action will enroll <strong className="text-slate-900">{convertModal.name}</strong> as an active student and automatically create an invoice for their first tuition payment of <strong className="text-slate-900">{courseMap.get(convertModal.courseId || '') ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(courseMap.get(convertModal.courseId || '')!.fees) : '₹0'}</strong>.
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Student Name</label>
                <input
                  type="text"
                  disabled
                  value={convertModal.name}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500"
                />
              </div>

              {/* Course */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Intended Batch</label>
                <input
                  type="text"
                  disabled
                  value={courseMap.get(convertModal.courseId || '')?.title || 'Unknown'}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500"
                />
              </div>

              {/* Join Date */}
              <div className="space-y-1">
                <label htmlFor="joinDate" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Enrollment Date</label>
                <input
                  id="joinDate"
                  type="date"
                  required
                  value={joinDate}
                  onChange={(e) => setJoinDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConvertModal(null)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-650 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={converting}
                  className="flex-1 bg-accent hover:bg-accent/90 disabled:bg-accent/70 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {converting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Converting...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>Confirm Enrollment</span>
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
