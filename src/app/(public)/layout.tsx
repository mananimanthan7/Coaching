import React from 'react'
import { auth } from '@/auth'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default async function PublicLayout({
  children
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  const isLoggedIn = !!session?.user

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Client Navbar */}
      <Navbar isLoggedIn={isLoggedIn} />

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Branding Column */}
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Edu<span className="text-accent font-sans">Track</span>
              </span>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Empowering Rajkot's students to reach their full potential in national exams (JEE/NEET) and local board success.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/" className="text-sm text-slate-300 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/courses" className="text-sm text-slate-300 hover:text-white transition-colors">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-slate-300 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">Contact Office</h3>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                101, Star Chambers, Harihar Chowk,<br />
                Yagnik Road, Rajkot, Gujarat - 360001
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Email: <span className="text-white">contact@edutrack.in</span><br />
                Phone: <span className="text-white">+91 90992 15815</span>
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} EduTrack. All Rights Reserved. Built for Rajkot, Gujarat.</p>
            <p className="mt-2 sm:mt-0">Gujarati & Hindi Translation Enabled</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
