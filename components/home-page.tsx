'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BookOpen, ClipboardList } from 'lucide-react'

interface HomePageProps {
  onNavigate: (page: 'view-mcqs' | 'attend-test') => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 text-pretty">
            Quiz Master
          </h1>
          <p className="text-xl text-slate-300 text-pretty">
            Master your knowledge with comprehensive MCQ practice
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* View MCQs Card */}
          <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-all cursor-pointer group">
            <div
              onClick={() => onNavigate('view-mcqs')}
              className="p-8 h-full flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="bg-blue-500/20 p-4 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                <BookOpen className="w-12 h-12 text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  View All MCQs
                </h2>
                <p className="text-slate-300">
                  Browse and practice questions with filters and search
                </p>
              </div>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white w-full">
                Browse Questions
              </Button>
            </div>
          </Card>

          {/* Attend Test Card */}
          <Card className="bg-slate-800 border-slate-700 hover:border-emerald-500 transition-all cursor-pointer group">
            <div
              onClick={() => onNavigate('attend-test')}
              className="p-8 h-full flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="bg-emerald-500/20 p-4 rounded-lg group-hover:bg-emerald-500/30 transition-colors">
                <ClipboardList className="w-12 h-12 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Attend MCQ Test
                </h2>
                <p className="text-slate-300">
                  Take a timed test with weighted questions
                </p>
              </div>
              <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white w-full">
                Start Test
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-12 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-3">
            About This Quiz
          </h3>
          <ul className="text-slate-300 space-y-2 text-sm">
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>44 questions covering 7 different topics</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Questions weighted by topic importance</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Detailed analytics and performance tracking</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Difficulty levels from Easy to Hard</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
