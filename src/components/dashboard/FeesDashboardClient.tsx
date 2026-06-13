'use client'

import React, { useState } from 'react'
import { useToast } from '@/context/ToastContext'
import { 
  CreditCard, 
  Search, 
  CheckCircle, 
  Printer, 
  Calendar,
  X,
  TrendingUp,
  DollarSign,
  Briefcase,
  AlertCircle
} from 'lucide-react'

interface Student {
  id: string
  name: string
  phone: string
  courseId: string
}

interface Course {
  id: string
  title: string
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

interface FeesDashboardClientProps {
  initialFees: Fee[]
  students: Student[]
  courses: Course[]
}

export default function FeesDashboardClient({ initialFees, students, courses }: FeesDashboardClientProps) {
  const { showToast } = useToast()
  const [fees, setFees] = useState<Fee[]>(initialFees)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'PAID'>('ALL')
  
  // Modals state
  const [markPaidModal, setMarkPaidModal] = useState<Fee | null>(null)
  const [receiptModal, setReceiptModal] = useState<Fee | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Payment Form State
  const [paymentData, setPaymentData] = useState({
    method: 'UPI',
    receiptNo: '',
    paidDate: new Date().toISOString().split('T')[0]
  })

  const studentMap = new Map(students.map(s => [s.id, s]))
  const courseMap = new Map(courses.map(c => [c.id, c]))

  // Open Mark Paid Modal & Pre-generate receipt number
  const handleOpenMarkPaid = (fee: Fee) => {
    const randomReceiptNum = Math.floor(100000 + Math.random() * 900000)
    setPaymentData({
      method: 'UPI',
      receiptNo: `ET-2026-${randomReceiptNum}`,
      paidDate: new Date().toISOString().split('T')[0]
    })
    setMarkPaidModal(fee)
  }

  const handleMarkPaidSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!markPaidModal) return

    if (!paymentData.receiptNo.trim()) {
      showToast('Receipt number is required', 'warning')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(`/api/fees/${markPaidModal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'PAID',
          paidDate: new Date(paymentData.paidDate),
          method: paymentData.method,
          receiptNo: paymentData.receiptNo
        })
      })

      if (response.ok) {
        const updatedFee = await response.json()
        setFees(prev => prev.map(f => f.id === markPaidModal.id ? updatedFee : f))
        showToast('Payment recorded successfully!', 'success')
        setMarkPaidModal(null)
      } else {
        showToast('Failed to record payment', 'error')
      }
    } catch (err) {
      showToast('An error occurred', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  // Financial Summary calculations
  const totalInvoiced = fees.reduce((sum, f) => sum + f.amount, 0)
  const totalCollected = fees.filter(f => f.status === 'PAID').reduce((sum, f) => sum + f.amount, 0)
  const totalPending = fees.filter(f => f.status === 'PENDING').reduce((sum, f) => sum + f.amount, 0)

  // Filtered list
  const filteredFees = fees.filter((fee) => {
    const student = studentMap.get(fee.studentId)
    const studentName = student ? student.name.toLowerCase() : ''
    const receiptNo = fee.receiptNo ? fee.receiptNo.toLowerCase() : ''
    
    const matchesStatus = statusFilter === 'ALL' || fee.status === statusFilter
    const matchesSearch = 
      studentName.includes(search.toLowerCase()) || 
      receiptNo.includes(search.toLowerCase()) ||
      (student && student.phone.includes(search))

    return matchesStatus && matchesSearch
  })

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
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

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6 text-left relative">
      {/* Printable Receipt Layout (hidden by default, shown only during print window) */}
      {receiptModal && (
        <div className="hidden print:block fixed inset-0 bg-white text-black p-10 z-50 text-left">
          <div className="max-w-xl mx-auto border-2 border-slate-900 p-8 space-y-6 rounded-lg">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
              <div>
                <h1 className="font-serif text-3xl font-extrabold tracking-tight">EduTrack</h1>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Coaching Institute Rajkot</p>
                <p className="text-[10px] text-slate-400 mt-1">Yagnik Road, Rajkot, Gujarat - 360001</p>
              </div>
              <div className="text-right">
                <h2 className="text-lg font-bold uppercase tracking-wider text-slate-800">Fee Receipt</h2>
                <p className="text-xs font-mono mt-1">Receipt No: {receiptModal.receiptNo}</p>
                <p className="text-xs text-slate-500 mt-0.5">Date: {formatDate(receiptModal.paidDate)}</p>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 text-sm pt-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-450">Student Name</span>
                <p className="font-bold text-slate-900">{studentMap.get(receiptModal.studentId)?.name || 'Unknown student'}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-450">Mobile Number</span>
                <p className="font-bold text-slate-900">+91 {studentMap.get(receiptModal.studentId)?.phone || 'N/A'}</p>
              </div>
              <div className="col-span-2">
                <span className="text-[10px] uppercase font-bold text-slate-450">Enrolled Batch/Course</span>
                <p className="font-bold text-slate-900">
                  {courseMap.get(studentMap.get(receiptModal.studentId)?.courseId || '')?.title || 'General / Foundation'}
                </p>
              </div>
            </div>

            {/* Table */}
            <table className="w-full text-left border-collapse border-t border-b border-slate-350 text-sm mt-6">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-350 font-bold">
                  <th className="py-2.5">Description</th>
                  <th className="py-2.5 text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3">Monthly Tuition / Program Enrollment Fees</td>
                  <td className="py-3 text-right font-mono font-bold">{formatINR(receiptModal.amount)}</td>
                </tr>
              </tbody>
            </table>

            {/* Summary */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-slate-900">
              <div className="text-xs text-slate-500 font-medium">
                Payment Method: <span className="font-bold text-slate-800">{receiptModal.method || 'Cash'}</span>
              </div>
              <div className="text-right">
                <span className="text-xs uppercase font-bold text-slate-450 block">Grand Total Paid</span>
                <span className="text-xl font-bold font-mono text-primary">{formatINR(receiptModal.amount)}</span>
              </div>
            </div>

            <div className="pt-12 flex justify-between items-center text-xs">
              <div>
                <div className="w-32 border-b border-slate-500"></div>
                <div className="text-[10px] text-slate-400 mt-1.5 text-center">Student Signature</div>
              </div>
              <div className="text-right">
                <div className="w-32 border-b border-slate-500 ml-auto"></div>
                <div className="text-[10px] text-slate-400 mt-1.5 text-center">Authorized Signatory</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-primary">Fees Management</h1>
        <p className="text-sm text-slate-500">View payment schedules, record collections, and print student receipts.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Invoiced</span>
            <div className="text-xl font-extrabold text-primary">{formatINR(totalInvoiced)}</div>
          </div>
          <div className="p-2.5 bg-slate-50 text-slate-500 rounded-lg">
            <CreditCard className="h-5 w-5" />
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Collected</span>
            <div className="text-xl font-extrabold text-emerald-600">{formatINR(totalCollected)}</div>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <TrendingUp className="h-5 w-5" />
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending</span>
            <div className="text-xl font-extrabold text-rose-650">{formatINR(totalPending)}</div>
          </div>
          <div className="p-2.5 bg-rose-50 text-rose-600 rounded-lg">
            <AlertCircle className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search fees by student name, receipt..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 w-full md:w-auto">
          {(['ALL', 'PENDING', 'PAID'] as const).map((status) => (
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

      {/* Fees Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-6">Amount</th>
                <th className="py-4 px-6">Due Date</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Payment Info</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredFees.length > 0 ? (
                filteredFees.map((fee) => {
                  const student = studentMap.get(fee.studentId)
                  return (
                    <tr key={fee.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-800">{student?.name || 'Unknown Student'}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{student?.phone}</div>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-900">
                        {formatINR(fee.amount)}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-500">
                        {formatDate(fee.dueDate)}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          fee.status === 'PAID'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                            : 'bg-rose-50 border-rose-200 text-rose-600'
                        }`}>
                          {fee.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {fee.status === 'PAID' ? (
                          <div className="space-y-0.5 text-xs text-slate-600">
                            <div>Method: <span className="font-semibold text-slate-800">{fee.method}</span></div>
                            <div className="text-[10px] text-slate-450 font-mono">Receipt: {fee.receiptNo}</div>
                            <div className="text-[10px] text-slate-400">Paid: {formatDate(fee.paidDate)}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-xs italic">Awaiting payment</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        {fee.status === 'PENDING' ? (
                          <button
                            onClick={() => handleOpenMarkPaid(fee)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-3 rounded-lg text-xs transition-colors cursor-pointer"
                          >
                            Mark Paid
                          </button>
                        ) : (
                          <button
                            onClick={() => setReceiptModal(fee)}
                            className="p-1.5 text-primary hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-semibold ml-auto"
                          >
                            <Printer className="h-4 w-4 text-slate-400" />
                            <span>Receipt</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                    No fee invoices found matching the filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark Paid Modal */}
      {markPaidModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in duration-200">
            <div className="bg-primary text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-lg font-bold">Record Payment</h3>
              </div>
              <button
                onClick={() => setMarkPaidModal(null)}
                className="text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleMarkPaidSubmit} className="p-6 space-y-4">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs text-slate-650 leading-relaxed">
                Recording payment of <strong className="text-slate-900">{formatINR(markPaidModal.amount)}</strong> for <strong className="text-slate-900">{studentMap.get(markPaidModal.studentId)?.name || 'student'}</strong>.
              </div>

              {/* Payment Method */}
              <div className="space-y-1">
                <label htmlFor="pay-method" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Payment Method</label>
                <select
                  id="pay-method"
                  value={paymentData.method}
                  onChange={(e) => setPaymentData({ ...paymentData, method: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                >
                  <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer (IMPS / NEFT)</option>
                </select>
              </div>

              {/* Receipt No */}
              <div className="space-y-1">
                <label htmlFor="receipt-no" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Receipt / Reference ID</label>
                <input
                  id="receipt-no"
                  type="text"
                  required
                  placeholder="ET-2026-XXXX"
                  value={paymentData.receiptNo}
                  onChange={(e) => setPaymentData({ ...paymentData, receiptNo: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Paid Date */}
              <div className="space-y-1">
                <label htmlFor="paid-date" className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Date Received</label>
                <input
                  id="paid-date"
                  type="date"
                  required
                  value={paymentData.paidDate}
                  onChange={(e) => setPaymentData({ ...paymentData, paidDate: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setMarkPaidModal(null)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-650 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-500/70 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Record Collection</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Receipt Modal Drawer (Screen Preview & Print Option) */}
      {receiptModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in duration-200 flex flex-col justify-between">
            <div className="bg-primary text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-lg font-bold">Print Receipt Preview</h3>
              </div>
              <button
                onClick={() => setReceiptModal(null)}
                className="text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Screen Receipt Rendering */}
            <div className="p-8 space-y-6 text-sm text-slate-800">
              <div className="border border-slate-250 p-6 rounded-2xl space-y-5 bg-slate-50/50 shadow-inner">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                  <div>
                    <h4 className="font-serif text-xl font-black text-primary">EduTrack</h4>
                    <p className="text-[10px] text-slate-500 font-semibold tracking-wide uppercase">Yagnik Road, Rajkot</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-md">Paid Receipt</span>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">No: {receiptModal.receiptNo}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400">Student Name</span>
                    <p className="font-bold text-slate-900">{studentMap.get(receiptModal.studentId)?.name || 'Unknown student'}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400">Phone Number</span>
                    <p className="font-bold text-slate-900">+91 {studentMap.get(receiptModal.studentId)?.phone || 'N/A'}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] uppercase font-bold text-slate-400">Assigned Course</span>
                    <p className="font-bold text-slate-900">
                      {courseMap.get(studentMap.get(receiptModal.studentId)?.courseId || '')?.title || 'General / Foundation'}
                    </p>
                  </div>
                </div>

                {/* Fees Grid */}
                <div className="border-t border-b border-slate-200 py-2.5 flex justify-between items-center text-xs font-semibold">
                  <span>Tuition / Coaching Fees</span>
                  <span className="font-mono">{formatINR(receiptModal.amount)}</span>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center font-bold text-sm">
                  <span className="text-xs text-slate-450 uppercase">Payment via {receiptModal.method || 'Cash'}</span>
                  <span className="text-lg text-primary font-mono">{formatINR(receiptModal.amount)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-6 border-t border-slate-150 bg-slate-50 flex gap-4">
              <button
                type="button"
                onClick={() => setReceiptModal(null)}
                className="flex-1 bg-white hover:bg-slate-100 text-slate-650 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors border border-slate-200 cursor-pointer text-center"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 bg-accent hover:bg-accent/90 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
