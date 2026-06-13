'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { Menu, X, Globe, LogIn, LayoutDashboard } from 'lucide-react'

interface NavbarProps {
  isLoggedIn: boolean
}

export default function Navbar({ isLoggedIn }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [langDropdown, setLangDropdown] = useState(false)
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  const navLinks = [
    { href: '/', label: t('navHome') },
    { href: '/courses', label: t('navCourses') },
    { href: '/about', label: t('navAbout') },
    { href: '/contact', label: t('navContact') }
  ]

  const handleLanguageChange = (lang: 'en' | 'gu' | 'hi') => {
    setLanguage(lang)
    setLangDropdown(false)
  }

  const getLangName = (lang: string) => {
    if (lang === 'gu') return 'ગુજરાતી'
    if (lang === 'hi') return 'हिन्दी'
    return 'English'
  }

  return (
    <nav className="bg-primary text-white sticky top-0 z-40 shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-1">
              Edu<span className="text-accent font-sans">Track</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isActive ? 'text-accent border-b-2 border-accent pb-1' : 'text-slate-350'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Actions & Language Selector */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Lang Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdown(!langDropdown)}
                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition-all focus:outline-none"
              >
                <Globe className="h-4 w-4 text-accent" />
                <span>{getLangName(language)}</span>
              </button>
              {langDropdown && (
                <div className="absolute right-0 mt-2 w-32 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 z-50">
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange('gu')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    ગુજરાતી
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hi')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    हिन्दी
                  </button>
                </div>
              )}
            </div>

            {/* Auth Button */}
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 text-sm bg-accent hover:bg-accent/90 text-white font-medium px-4 py-2 rounded-lg transition-all shadow-md"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{t('navDashboard')}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 text-sm bg-slate-850 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-medium px-4 py-2 rounded-lg transition-all"
              >
                <LogIn className="h-4 w-4" />
                <span>{t('navLogin')}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Lang Icon Switcher */}
            <button
              onClick={() => {
                const nextLangMap: Record<'en' | 'gu' | 'hi', 'en' | 'gu' | 'hi'> = {
                  en: 'gu',
                  gu: 'hi',
                  hi: 'en'
                }
                setLanguage(nextLangMap[language])
              }}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white bg-slate-800 border border-slate-700 focus:outline-none"
              title="Change Language"
            >
              <Globe className="h-4 w-4 text-accent" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-slate-800 px-4 pt-2 pb-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-lg"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 text-base bg-accent text-white font-semibold px-4 py-2.5 rounded-lg"
              >
                <LayoutDashboard className="h-5 w-5" />
                <span>{t('navDashboard')}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 text-base bg-slate-800 border border-slate-700 text-slate-200 font-semibold px-4 py-2.5 rounded-lg"
              >
                <LogIn className="h-5 w-5" />
                <span>{t('navLogin')}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
