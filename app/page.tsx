'use client'

import { useState } from 'react'
import HomePage from '@/components/home-page'
import ViewMCQs from '@/components/view-mcqs'
import AttendTest from '@/components/attend-test'

type PageState = 'home' | 'view-mcqs' | 'attend-test'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageState>('home')

  const handleNavigate = (page: PageState) => {
    setCurrentPage(page)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {currentPage === 'home' && (
        <HomePage onNavigate={handleNavigate} />
      )}
      {currentPage === 'view-mcqs' && (
        <ViewMCQs onBack={() => handleNavigate('home')} />
      )}
      {currentPage === 'attend-test' && (
        <AttendTest onBack={() => handleNavigate('home')} />
      )}
    </main>
  )
}
