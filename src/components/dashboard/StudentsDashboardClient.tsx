'use client'

import React, { useState } from 'react'
import { useToast } from '@/context/ToastContext'
import {
  Users,
  Search,
  UserPlus,
  Phone,
  Mail,
  MapPin,
  Calendar,
  X,
  CheckCircle,
  XCircle,
  Eye,
  CreditCard
} from 'lucide-react'

interface Course {
  id: string
  title: string
  fees: number
  duration: string
  category: string
}

interface Fee {
  id: string
  studentId: string
  amount: number
  dueDate: string
  status: 'PENDING' | 'PAID'
  paidDate: string | null
  method: string | null
  receiptNo: string | null
}

interface Student {
  id: string
  name: string
  phone: string
  email: string | null
  address: string | null
  courseId: string
  joinDate: string
  isActive: boolean
}

interface StudentsDashboardClientProps {
  initialStudents: Student[]
  courses: Course[]
  fees: Fee[]
}

export default function StudentsDashboardClient({ initialStudents, courses, fees }: StudentsDashboardClientProps) {
  const { showToast } = useToast()
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [localFees, setLocalFees] = useState<Fee[]>(fees)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

  // Modals state
  const [addModal, setAddModal] = useState(false)
  const [viewStudent, setViewStudent] = useState<Student | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [togglingId, setTogglingId] = useState<string | null>(null)

  // Add Student Form State
  const [newStudent, setNewStudent] = useState({
    name: '',
    phone: '',
    email: '',
    address: 'Rajkot, Gujarat',
    courseId: '',
    joinDate: new Date().toISOString().split('T')[0],
    isActive: true,
    initialFeeAmount: ''
  })

  const courseMap = new Map(courses.map(c => [c.id, c]))

  // Auto-fill course fee in form when course is selected
  const handleCourseChange = (courseId: string) => {
    const selectedCourse = courseMap.get(courseId)
    setNewStudent(prev => ({
      ...prev,
      courseId,
      initialFeeAmount: selectedCourse ? selectedCourse.fees.toString() : ''
    }))
  }

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newStudent.name.trim() || !newStudent.phone.trim() || !newStudent.courseId) {
      showToast('Name, Phone, and Course are required', 'warning')
      return
    }

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(newStudent.phone)) {
      showToast('Please enter a valid 10-digit Indian phone number', 'error')
      return
    }

    setSubmitting(true)
    try {
      // 1. Create student
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newStudent.name,
          phone: newStudent.phone,
          email: newStudent.email || null,
          address: newStudent.address || null,
          courseId: newStudent.courseId,
          joinDate: new Date(newStudent.joinDate),
          isActive: newStudent.isActive
        })
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Failed to register student')
      }

      const createdStudent = await response.json()

      // 2. Create invoice/fee record if fee amount is specified
      if (newStudent.initialFeeAmount && parseFloat(newStudent.initialFeeAmount) > 0) {
        const dueDate = new Date(newStudent.joinDate)
        dueDate.setMonth(dueDate.getMonth() + 1) // Due 1 month from enroll

        const feeResponse = await fetch('/api/fees', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: createdStudent.id,
            amount: parseFloat(newStudent.initialFeeAmount),
            dueDate,
            status: 'PENDING'
          })
        })

        if (feeResponse.ok) {
          const createdFee = await feeResponse.json()
          setLocalFees(prev => [createdFee, ...prev])
        }
      }

      // Add student to local state
      setStudents(prev => [createdStudent, ...prev])
      showToast('Student enrolled successfully!', 'success')

      // Reset state
      setNewStudent({
        name: '',
        phone: '',
        email: '',
        address: 'Rajkot, Gujarat',
        courseId: '',
        joinDate: new Date().toISOString().split('T')[0],
        isActive: true,
        initialFeeAmount: ''
      })
      setAddModal(false)
    } catch (err: any) {
      showToast(err.message || 'Failed to create student', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleStatus = async (studentId: string, currentStatus: boolean) => {
    setTogglingId(studentId)
    const nextStatus = !currentStatus
    try {
      const response = await fetch(`/api/students/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: nextStatus })
      })

      if (response.ok) {
        const updated = await response.json()
        setStudents(prev => prev.map(s => s.id === studentId ? updated : s))
        if (viewStudent && viewStudent.id === studentId) {
          setViewStudent(updated)
        }
        showToast(`Student marked as ${nextStatus ? 'Active' : 'Inactive'}`, 'success')
      } else {
        showToast('Failed to update student status', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setTogglingId(null)
    }
  }

  // Filter lists
  const filteredStudents = students.filter((student) => {
    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && student.isActive) ||
      (statusFilter === 'INACTIVE' && !student.isActive)

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.phone.includes(search) ||
      (student.email && student.email.toLowerCase().includes(search.toLowerCase())) ||
      (student.address && student.address.toLowerCase().includes(search.toLowerCase()))

    return matchesStatus && matchesSearch
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Get fees of selected student
  const studentFees = viewStudent ? localFees.filter(f => f.studentId === viewStudent.id) : []

  return (
    <div className="space-y-6 text-left relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-primary">Students Directory</h1>
          <p className="text-sm text-slate-500">Manage enrolled student profiles, academic courses, and view fee invoices.</p>
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="bg-accent hover:bg-accent/90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer focus:outline-none"
        >
          <UserPlus className="h-4.5 w-4.5" />
          <span>Add New Student</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search students by name, mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 w-full md:w-auto">
          {(['ALL', 'ACTIVE', 'INACTIVE'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${statusFilter === status
                  ? 'bg-accent border-accent text-white shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100'
                }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Course / Batch</th>
                <th className="py-4 px-6">Enrollment Date</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((stud) => {
                  const course = courseMap.get(stud.courseId)
                  return (
                    <tr key={stud.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-800">{stud.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{stud.phone}</div>
                      </td>
                      <td className="py-4 px-6">
                        {course ? (
                          <div className="space-y-0.5">
                            <span className="font-semibold text-slate-750">{course.title}</span>
                            <span className="block text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md w-max font-bold">
                              {course.category}
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">No course assigned</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-500">
                        {formatDate(stud.joinDate)}
                      </td>
                      <td className="py-4 px-6">
                        <button
                          disabled={togglingId === stud.id}
                          onClick={() => handleToggleStatus(stud.id, stud.isActive)}
                          className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 focus:outline-none ${stud.isActive
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 group'
                              : 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600'
                            }`}
                        >
                          {stud.isActive ? (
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
                        <button
                          onClick={() => setViewStudent(stud)}
                          className="p-1.5 text-primary hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-200 flex items-center gap-1.5 ml-auto text-xs font-semibold"
                        >
                          <Eye className="h-4 w-4 text-slate-400" />
                          <span>Quick View</span>
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    No students registered or matching search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out / Modal Drawer for Student Quick View */}
      {viewStudent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-end">
          <div className="bg-white h-full max-w-md w-full shadow-2xl overflow-y-auto flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-300">
            <div>
              {/* Header */}
              <div className="bg-primary text-white p-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  <h3 className="font-serif text-lg font-bold">Student Profile Details</h3>
                </div>
                <button
                  onClick={() => setViewStudent(null)}
                  className="text-slate-400 hover:text-white transition-colors focus:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">
                {/* Contact Card */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-primary">{viewStudent.name}</h4>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${viewStudent.isActive
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                        : 'bg-rose-50 border-rose-200 text-rose-600'
                      }`}>
                      {viewStudent.isActive ? 'Active Student' : 'Inactive'}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-650">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">+91 {viewStudent.phone}</span>
                    </div>
                    {viewStudent.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-slate-400" />
                        <span>{viewStudent.email}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{viewStudent.address || 'Rajkot, Gujarat'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>Enrolled Date: {formatDate(viewStudent.joinDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Batch Information */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Current Program Batch</h5>
                  <div className="border border-slate-200 rounded-xl p-4 flex justify-between items-center bg-white shadow-xs">
                    <div>
                      <div className="font-bold text-slate-800 text-sm">{courseMap.get(viewStudent.courseId)?.title || 'Unknown'}</div>
                      <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
                        {courseMap.get(viewStudent.courseId)?.category || 'General'} Program
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400">Total Course Fee</div>
                      <div className="font-bold text-primary">{courseMap.get(viewStudent.courseId) ? formatINR(courseMap.get(viewStudent.courseId)!.fees) : '₹0'}</div>
                    </div>
                  </div>
                </div>

                {/* Fee history */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1">
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>Invoicing & Payments History</span>
                  </h5>

                  <div className="space-y-2">
                    {studentFees.length > 0 ? (
                      studentFees.map((fee) => (
                        <div key={fee.id} className="border border-slate-100 rounded-xl p-3.5 flex justify-between items-center hover:bg-slate-50/50 transition-all">
                          <div className="space-y-0.5">
                            <div className="font-bold text-slate-800 text-xs">{formatINR(fee.amount)}</div>
                            <div className="text-[10px] text-slate-450">
                              {fee.status === 'PAID' ? `Paid via ${fee.method || 'Cash'} on ${formatDate(fee.paidDate!)}` : `Due on ${formatDate(fee.dueDate)}`}
                            </div>
                            {fee.receiptNo && (
                              <div className="text-[9px] text-slate-400 font-mono">Receipt: {fee.receiptNo}</div>
                            )}
                          </div>
                          <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${fee.status === 'PAID'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                              : 'bg-rose-50 border-rose-200 text-rose-600'
                            }`}>
                            {fee.status}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl text-xs text-slate-400 italic">
                        No invoices generated yet.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Toggle Status */}
            <div className="p-6 border-t border-slate-150 bg-slate-50 flex gap-4">
              <button
                onClick={() => handleToggleStatus(viewStudent.id, viewStudent.isActive)}
                disabled={togglingId === viewStudent.id}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${viewStudent.isActive
                    ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100'
                  }`}
              >
                {viewStudent.isActive ? 'Suspend / Deactivate' : 'Activate Student'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {addModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in duration-200">
            <div className="bg-primary text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-lg font-bold">Enroll New Student</h3>
              </div>
              <button
                onClick={() => setAddModal(false)}
                className="text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="student-name" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Student Full Name *</label>
                <input
                  id="student-name"
                  type="text"
                  required
                  placeholder="e.g. Aarav Trivedi"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label htmlFor="student-phone" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Mobile Number *</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400 text-xs font-semibold">+91</span>
                  <input
                    id="student-phone"
                    type="tel"
                    required
                    placeholder="90992 15815"
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label htmlFor="student-email" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                <input
                  id="student-email"
                  type="email"
                  placeholder="name@example.com"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Course */}
              <div className="space-y-1">
                <label htmlFor="student-course" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Select Batch/Course *</label>
                <select
                  id="student-course"
                  required
                  value={newStudent.courseId}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-850 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer"
                >
                  <option value="">Choose program...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Initial Fee Amount */}
              <div className="space-y-1">
                <label htmlFor="initial-fee" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Setup Initial Invoiced Fee (₹)</label>
                <input
                  id="initial-fee"
                  type="number"
                  placeholder="Tuition amount"
                  value={newStudent.initialFeeAmount}
                  onChange={(e) => setNewStudent({ ...newStudent, initialFeeAmount: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Join Date */}
              <div className="space-y-1">
                <label htmlFor="student-joindate" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Enrollment Date</label>
                <input
                  id="student-joindate"
                  type="date"
                  required
                  value={newStudent.joinDate}
                  onChange={(e) => setNewStudent({ ...newStudent, joinDate: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Address */}
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="student-address" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Residential Address</label>
                <input
                  id="student-address"
                  type="text"
                  placeholder="102, Royal Apartments, Kalawad Road, Rajkot"
                  value={newStudent.address}
                  onChange={(e) => setNewStudent({ ...newStudent, address: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex gap-3 sm:col-span-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAddModal(false)}
                  className="flex-1 bg-slate-105 hover:bg-slate-200 text-slate-650 font-semibold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer text-center"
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
                      <span>Enrolling...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4.5 w-4.5" />
                      <span>Confirm & Enroll</span>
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
