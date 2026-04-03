'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Home,
  Check,
  X,
  ChevronDown,
  TrendingUp,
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

interface TestResultsProps {
  questions: Question[]
  totalTime: number
  onBack: () => void
  onHome: () => void
}

interface TopicStats {
  topic: string
  total: number
  correct: number
  percentage: number
}

export default function TestResults({
  questions,
  totalTime,
  onBack,
  onHome,
}: TestResultsProps) {
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set())

  // Calculate stats
  const stats = useMemo(() => {
    const totalQuestions = questions.length
    const correctAnswers = questions.filter(
      (q) => q.userAnswer === q.answer
    ).length
    const incorrectAnswers = totalQuestions - correctAnswers
    const percentage = Math.round((correctAnswers / totalQuestions) * 100)

    // Stats by topic
    const topicStatsMap: Record<string, TopicStats> = {}
    questions.forEach((q) => {
      if (!topicStatsMap[q.topic]) {
        topicStatsMap[q.topic] = {
          topic: q.topic,
          total: 0,
          correct: 0,
          percentage: 0,
        }
      }
      topicStatsMap[q.topic].total += 1
      if (q.userAnswer === q.answer) {
        topicStatsMap[q.topic].correct += 1
      }
    })

    // Calculate percentages
    Object.keys(topicStatsMap).forEach((topic) => {
      topicStatsMap[topic].percentage = Math.round(
        (topicStatsMap[topic].correct / topicStatsMap[topic].total) * 100
      )
    })

    const topicStats = Object.values(topicStatsMap).sort(
      (a, b) => b.percentage - a.percentage
    )

    // Stats by difficulty
    const difficultyStats = {
      Easy: {
        total: 0,
        correct: 0,
        percentage: 0,
      },
      Medium: {
        total: 0,
        correct: 0,
        percentage: 0,
      },
      Hard: {
        total: 0,
        correct: 0,
        percentage: 0,
      },
    }

    questions.forEach((q) => {
      difficultyStats[q.difficulty as keyof typeof difficultyStats].total += 1
      if (q.userAnswer === q.answer) {
        difficultyStats[q.difficulty as keyof typeof difficultyStats].correct += 1
      }
    })

    Object.keys(difficultyStats).forEach((difficulty) => {
      const stats = difficultyStats[difficulty as keyof typeof difficultyStats]
      stats.percentage =
        stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
    })

    return {
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      percentage,
      topicStats,
      difficultyStats,
    }
  }, [questions])

  const toggleTopic = (topic: string) => {
    setExpandedTopics((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(topic)) {
        newSet.delete(topic)
      } else {
        newSet.add(topic)
      }
      return newSet
    })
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

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-emerald-400'
    if (percentage >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-emerald-600'
    if (percentage >= 60) return 'bg-yellow-600'
    return 'bg-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">Test Results</h1>
          <div className="flex gap-3">
            <Button
              onClick={onBack}
              variant="outline"
              className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retake Test
            </Button>
            <Button
              onClick={onHome}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </div>
        </div>

        {/* Overall Score */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600 p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className={`text-5xl font-bold mb-2 ${getScoreColor(stats.percentage)}`}>
                {stats.percentage}%
              </div>
              <p className="text-slate-300">Overall Score</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-400 mb-2">
                {stats.correctAnswers}
              </div>
              <p className="text-slate-300">Correct</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">
                {stats.incorrectAnswers}
              </div>
              <p className="text-slate-300">Incorrect</p>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">
                {formatTime(totalTime)}
              </div>
              <p className="text-slate-300">Total Time</p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance by Difficulty */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-400" />
                Performance by Difficulty
              </h2>

              <div className="space-y-4">
                {Object.entries(stats.difficultyStats).map(([difficulty, data]) => (
                  <div key={difficulty}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">
                        {difficulty} ({data.correct}/{data.total})
                      </span>
                      <span className={`font-bold ${getScoreColor(data.percentage)}`}>
                        {data.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${getProgressBarColor(data.percentage)}`}
                        style={{ width: `${data.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance by Topic */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Performance by Topic
              </h2>

              <div className="space-y-3">
                {stats.topicStats.map((topic) => (
                  <div
                    key={topic.topic}
                    className="bg-slate-700/50 rounded-lg p-4"
                  >
                    <button
                      onClick={() => toggleTopic(topic.topic)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-white">
                            {topic.topic}
                          </span>
                          <span className={`font-bold ${getScoreColor(topic.percentage)}`}>
                            {topic.percentage}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-600 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${getProgressBarColor(topic.percentage)}`}
                            style={{ width: `${topic.percentage}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-slate-400 mt-2">
                          {topic.correct} of {topic.total} correct
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 ml-4 transition-transform ${
                          expandedTopics.has(topic.topic) ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Expanded Topic Questions */}
                    {expandedTopics.has(topic.topic) && (
                      <div className="mt-4 space-y-3 border-t border-slate-600 pt-4">
                        {questions
                          .filter((q) => q.topic === topic.topic)
                          .map((q) => {
                            const isCorrect = q.userAnswer === q.answer

                            return (
                              <div
                                key={q.id}
                                className={`p-3 rounded-lg border ${
                                  isCorrect
                                    ? 'border-emerald-600/50 bg-emerald-900/20'
                                    : 'border-red-600/50 bg-red-900/20'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex-shrink-0 mt-1">
                                    {isCorrect ? (
                                      <Check className="w-5 h-5 text-emerald-400" />
                                    ) : (
                                      <X className="w-5 h-5 text-red-400" />
                                    )}
                                  </div>
                                  <div className="flex-1 text-sm">
                                    <p className="text-white font-medium mb-1">
                                      {q.question}
                                    </p>
                                    {q.userAnswer && (
                                      <p className="text-slate-300">
                                        Your answer:{' '}
                                        <span className="font-semibold">
                                          {q.userAnswer.toUpperCase()}.{' '}
                                          {q.options[q.userAnswer]}
                                        </span>
                                      </p>
                                    )}
                                    {!isCorrect && (
                                      <p className="text-emerald-400">
                                        Correct answer:{' '}
                                        <span className="font-semibold">
                                          {q.answer.toUpperCase()}.{' '}
                                          {q.options[q.answer]}
                                        </span>
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-300">Total Questions:</span>
                  <span className="font-semibold text-white">
                    {stats.totalQuestions}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Correct:</span>
                  <span className="font-semibold text-emerald-400">
                    {stats.correctAnswers}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Incorrect:</span>
                  <span className="font-semibold text-red-400">
                    {stats.incorrectAnswers}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-600 pt-4">
                  <span className="text-slate-300">Accuracy:</span>
                  <span className={`font-bold ${getScoreColor(stats.percentage)}`}>
                    {stats.percentage}%
                  </span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Time Metrics</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-300 mb-1">Total Time Spent</p>
                  <p className="text-2xl font-bold text-blue-400">
                    {formatTime(totalTime)}
                  </p>
                </div>
                <div className="bg-slate-700/50 rounded p-3">
                  <p className="text-slate-300 mb-1">Avg Time per Question</p>
                  <p className="text-xl font-bold text-slate-300">
                    {Math.round(totalTime / stats.totalQuestions)}s
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-emerald-900/20 border-emerald-600 p-6">
              <h3 className="text-lg font-bold text-white mb-3">
                Performance Rating
              </h3>
              <div className="text-center">
                <div className={`text-4xl font-bold mb-2 ${getScoreColor(stats.percentage)}`}>
                  {stats.percentage >= 80
                    ? 'Excellent'
                    : stats.percentage >= 60
                      ? 'Good'
                      : 'Needs Improvement'}
                </div>
                <p className="text-slate-300 text-sm">
                  {stats.percentage >= 80
                    ? 'Outstanding performance!'
                    : stats.percentage >= 60
                      ? 'Well done! Keep practicing.'
                      : 'Keep practicing to improve your score.'}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
