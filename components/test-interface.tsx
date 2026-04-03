'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  AlertCircle,
  Check,
  X,
} from 'lucide-react'

interface Question {
  id: string
  topic: string
  question: string
  options: Record<string, string>
  answer: string
  difficulty: string
  userAnswer: string | null
  timeTaken: number
}

interface TestInterfaceProps {
  questions: Question[]
  onComplete: (questions: Question[], totalTime: number) => void
  onBack: () => void
}

export default function TestInterface({
  questions,
  onComplete,
  onBack,
}: TestInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | null>>(
    questions.reduce((acc, q) => ({ ...acc, [q.id]: null }), {})
  )
  const [startTime] = useState(Date.now())
  const [elapsedTime, setElapsedTime] = useState(0)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const optionLabels = Object.keys(currentQuestion.options)
  const answeredCount = Object.values(answers).filter((a) => a !== null).length
  const totalQuestions = questions.length

  // Update elapsed time
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [startTime])

  const handleAnswerSelect = (optionKey: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey,
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSubmit = () => {
    setShowConfirmDialog(true)
  }

  const confirmSubmit = () => {
    const completedQuestions = questions.map((q) => ({
      ...q,
      userAnswer: answers[q.id] || null,
      timeTaken: elapsedTime,
    }))
    onComplete(completedQuestions, elapsedTime)
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    }
    return `${minutes}m ${secs}s`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sticky top-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-4 z-10">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Question {currentQuestionIndex + 1}/{totalQuestions}
            </h1>
            <p className="text-slate-400 text-sm">
              {answeredCount} of {totalQuestions} answered
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-white font-mono text-sm">
                {formatTime(elapsedTime)}
              </span>
            </div>

            <Button
              onClick={onBack}
              variant="ghost"
              className="text-slate-300 hover:text-white hover:bg-slate-700"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="bg-slate-800 border-slate-700 p-8">
              {/* Question Info */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant="secondary"
                    className={
                      currentQuestion.difficulty === 'Easy'
                        ? 'bg-emerald-900 text-emerald-300'
                        : currentQuestion.difficulty === 'Medium'
                          ? 'bg-yellow-900 text-yellow-300'
                          : 'bg-red-900 text-red-300'
                    }
                  >
                    {currentQuestion.difficulty}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-slate-700 border-slate-600 text-slate-300"
                  >
                    {currentQuestion.topic}
                  </Badge>
                </div>

                <h2 className="text-2xl font-semibold text-white">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {optionLabels.map((label) => {
                  const isSelected = answers[currentQuestion.id] === label

                  return (
                    <button
                      key={label}
                      onClick={() => handleAnswerSelect(label)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-900/20'
                          : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                      }`}
                    >
                      <p className="text-white">
                        <span className="font-semibold text-blue-400">
                          {label.toUpperCase()}.
                        </span>{' '}
                        {currentQuestion.options[label]}
                      </p>
                      {isSelected && (
                        <div className="mt-2">
                          <Check className="w-5 h-5 text-blue-400" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                variant="outline"
                className="flex-1 bg-slate-800 border-slate-700 text-white hover:bg-slate-700 disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentQuestionIndex === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Submit Test
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>

          {/* Question Navigator Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700 p-4 sticky top-32">
              <h3 className="font-semibold text-white mb-4">Questions</h3>
              <div className="grid grid-cols-5 lg:grid-cols-6 gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-full aspect-square rounded text-xs font-semibold transition-all flex items-center justify-center ${
                      idx === currentQuestionIndex
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                        : answers[q.id]
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-600 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded"></div>
                  <span className="text-slate-300">Current</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-600 rounded"></div>
                  <span className="text-slate-300">Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-slate-700 rounded"></div>
                  <span className="text-slate-300">Unanswered</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-slate-800 border-slate-700 p-6 max-w-sm">
            <AlertCircle className="w-12 h-12 text-yellow-400 mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Submit Test?
            </h2>
            <p className="text-slate-300 mb-4">
              You have answered {answeredCount} out of {totalQuestions} questions.
              Are you sure you want to submit?
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowConfirmDialog(false)}
                variant="outline"
                className="flex-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                Continue
              </Button>
              <Button
                onClick={confirmSubmit}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Submit
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
