'use client'

import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ChevronDown, Eye, EyeOff } from 'lucide-react'

interface Question {
  id: string
  topic: string
  question: string
  options: Record<string, string>
  answer: string
  difficulty: string
}

interface Topic {
  name: string
  weightage: number
}

interface MCQData {
  topics: Topic[]
  questions: Question[]
}

interface ViewMCQsProps {
  onBack: () => void
}

export default function ViewMCQs({ onBack }: ViewMCQsProps) {
  const [data, setData] = useState<MCQData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [showAnswers, setShowAnswers] = useState(false)
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(
    new Set()
  )
  const [expandedAnswers, setExpandedAnswers] = useState<Set<string>>(
    new Set()
  )

  // Load data on mount
  React.useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/data/mcqs.json')
        const jsonData = await response.json()
        setData(jsonData)
      } catch (error) {
        console.error('Failed to load MCQs:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  // Filter questions
  const filteredQuestions = useMemo(() => {
    if (!data) return []

    return data.questions.filter((q) => {
      const matchesSearch =
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.values(q.options).some((opt) =>
          opt.toLowerCase().includes(searchTerm.toLowerCase())
        )
      const matchesTopic =
        selectedTopic === 'all' || q.topic === selectedTopic
      const matchesDifficulty =
        selectedDifficulty === 'all' || q.difficulty === selectedDifficulty

      return matchesSearch && matchesTopic && matchesDifficulty
    })
  }, [data, searchTerm, selectedTopic, selectedDifficulty])

  const toggleAnswer = (questionId: string) => {
    setExpandedQuestions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  const toggleAnswerDisplay = (questionId: string) => {
    setExpandedAnswers((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white">Loading questions...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              View All MCQs
            </h1>
            <p className="text-slate-300">
              {filteredQuestions.length} questions found
            </p>
          </div>
          <Button
            onClick={onBack}
            variant="outline"
            className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <div className="space-y-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Search Questions
              </label>
              <Input
                type="text"
                placeholder="Search by question text or options..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              />
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Topic Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Topic
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option value="all">All Topics</option>
                  {data?.topics.map((topic) => (
                    <option key={topic.name} value={topic.name}>
                      {topic.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Difficulty
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
                >
                  <option value="all">All Levels</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              {/* Show Answers Toggle */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Display Answers
                </label>
                <Button
                  onClick={() => setShowAnswers(!showAnswers)}
                  className={`w-full flex items-center justify-center gap-2 ${
                    showAnswers
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-slate-700 hover:bg-slate-600'
                  } text-white`}
                >
                  {showAnswers ? (
                    <>
                      <Eye className="w-4 h-4" />
                      Answers Visible
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Answers Hidden
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700 p-8 text-center">
              <p className="text-slate-300">
                No questions match your filters. Try adjusting your search.
              </p>
            </Card>
          ) : (
            filteredQuestions.map((question) => {
              const isExpanded = expandedQuestions.has(question.id)
              const optionLabels = Object.keys(question.options)

              return (
                <Card
                  key={question.id}
                  className="bg-slate-800 border-slate-700 overflow-hidden"
                >
                  <div className="p-6">
                    {/* Question Header */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-semibold text-slate-400">
                            {question.id}
                          </span>
                          <Badge
                            variant="secondary"
                            className={
                              question.difficulty === 'Easy'
                                ? 'bg-emerald-900 text-emerald-300'
                                : question.difficulty === 'Medium'
                                  ? 'bg-yellow-900 text-yellow-300'
                                  : 'bg-red-900 text-red-300'
                            }
                          >
                            {question.difficulty}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="bg-slate-700 border-slate-600 text-slate-300"
                          >
                            {question.topic}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                          {question.question}
                        </h3>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                          {optionLabels.map((label) => {
                            const showAnswer = expandedAnswers.has(question.id)
                            const isCorrect = showAnswer && question.answer === label
                            return (
                              <div
                                key={label}
                                className={`p-3 rounded border transition-colors ${
                                  isCorrect
                                    ? 'bg-emerald-900/30 border-emerald-600'
                                    : 'bg-slate-700/50 border-slate-600'
                                }`}
                              >
                                <p className="text-white">
                                  <span className="font-semibold text-blue-400">
                                    {label.toUpperCase()}.
                                  </span>{' '}
                                  {question.options[label]}
                                </p>
                                {isCorrect && (
                                  <span className="text-emerald-400 text-xs font-semibold mt-1 block">
                                    ✓ Correct Answer
                                  </span>
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {/* Show Answer Button */}
                        <div className="flex gap-2 mb-4">
                          <Button
                            onClick={() => toggleAnswerDisplay(question.id)}
                            className={`flex items-center gap-2 ${
                              expandedAnswers.has(question.id)
                                ? 'bg-emerald-600 hover:bg-emerald-700'
                                : 'bg-slate-700 hover:bg-slate-600'
                            } text-white`}
                          >
                            {expandedAnswers.has(question.id) ? (
                              <>
                                <Eye className="w-4 h-4" />
                                Hide Answer
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Show Answer
                              </>
                            )}
                          </Button>

                          <Button
                            onClick={() => toggleAnswer(question.id)}
                            variant="ghost"
                            className="text-slate-300 hover:text-slate-100 hover:bg-slate-700 flex items-center gap-2"
                          >
                            <span className="text-sm">
                              {isExpanded ? 'Hide Details' : 'Show Details'}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </Button>
                        </div>

                        {/* Answer Display */}
                        {expandedAnswers.has(question.id) && (
                          <div className="mb-4 p-4 bg-emerald-900/20 rounded border border-emerald-600/50">
                            <p className="text-sm text-slate-100">
                              <span className="font-semibold text-emerald-400">
                                Answer: {question.answer.toUpperCase()}.
                              </span>{' '}
                              <span className="text-emerald-300">
                                {question.options[question.answer]}
                              </span>
                            </p>
                          </div>
                        )}

                        {/* Additional Details */}
                        {isExpanded && (
                          <div className="mt-4 p-4 bg-slate-700/30 rounded border border-slate-600">
                            <p className="text-sm text-slate-200">
                              <span className="font-semibold text-slate-300">
                                Question ID:
                              </span>{' '}
                              {question.id} | {' '}
                              <span className="font-semibold text-slate-300">
                                Difficulty:
                              </span>{' '}
                              {question.difficulty} | {' '}
                              <span className="font-semibold text-slate-300">
                                Topic:
                              </span>{' '}
                              {question.topic}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
