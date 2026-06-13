'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CreditCard, 
  Inbox, 
  LogOut, 
  Menu, 
  X,
  UserCheck
} from 'lucide-react'

interface DashboardSidebarProps {
  adminName: string
  adminEmail: string
}

export default function DashboardSidebar({ adminName, adminEmail }: DashboardSidebarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/leads', label: 'Leads (Inquiries)', icon: Inbox },
    { href: '/dashboard/students', label: 'Students', icon: Users },
    { href: '/dashboard/fees', label: 'Fees Collection', icon: CreditCard },
    { href: '/dashboard/courses', label: 'Courses CRUD', icon: BookOpen }
  ]

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' })
  }

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden fixed top-3 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg bg-primary text-white shadow-md focus:outline-none hover:bg-slate-800"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-primary text-slate-300 border-r border-slate-800 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Branding & Links */}
        <div className="flex flex-col">
          {/* Logo / Header */}
          <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-white">
              Edu<span className="text-accent font-sans">Track</span>
            </span>
            <span className="text-[10px] bg-accent/20 border border-accent/40 text-accent font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Admin
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 flex-1">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                    isActive
                      ? 'bg-accent text-white shadow-md'
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-accent transition-colors'}`} />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom: Admin Info & Logout */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-accent font-bold flex items-center justify-center text-sm">
              {adminName ? adminName.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white truncate flex items-center gap-1">
                <span>{adminName || 'Admin'}</span>
                <UserCheck className="h-3 w-3 text-emerald-400" />
              </div>
              <div className="text-[10px] text-slate-500 truncate">{adminEmail || 'admin@edutrack.in'}</div>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold hover:bg-rose-950/20 hover:text-rose-400 transition-colors border border-transparent hover:border-rose-900/40 text-left cursor-pointer focus:outline-none"
          >
            <LogOut className="h-4.5 w-4.5 text-slate-400 group-hover:text-rose-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile drawer */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-35 bg-black/55 backdrop-blur-xs lg:hidden"
        ></div>
      )}
    </>
  )
}
