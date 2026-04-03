'use client'

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Clock, AlertCircle } from 'lucide-react'
import TestInterface from '@/components/test-interface'
import TestResults from '@/components/test-results'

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

interface TestQuestion extends Question {
  userAnswer: string | null
  timeTaken: number
}

type TestState = 'loading' | 'ready' | 'taking-test' | 'results'

interface AttendTestProps {
  onBack: () => void
}

export default function AttendTest({ onBack }: AttendTestProps) {
  const [data, setData] = useState<MCQData | null>(null)
  const [testState, setTestState] = useState<TestState>('loading')
  const [testQuestions, setTestQuestions] = useState<TestQuestion[]>([])
  const [totalTime, setTotalTime] = useState(0)

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/data/mcqs.json')
        const jsonData = await response.json()
        setData(jsonData)
        setTestState('ready')
      } catch (error) {
        console.error('Failed to load MCQs:', error)
      }
    }
    loadData()
  }, [])

  const handleStartTest = () => {
    if (!data) return

    // Calculate number of questions per topic based on weightage
    const totalWeightage = data.topics.reduce((sum, t) => sum + t.weightage, 0)
    const totalQuestions = 100

    // Distribute questions based on weightage
    const questionsByTopic: Record<string, Question[]> = {}
    data.topics.forEach((topic) => {
      questionsByTopic[topic.name] = data.questions.filter(
        (q) => q.topic === topic.name
      )
    })

    const selectedQuestions: TestQuestion[] = []

    data.topics.forEach((topic) => {
      const questionsForTopic = Math.round(
        (topic.weightage / totalWeightage) * totalQuestions
      )
      const topicQuestions = questionsByTopic[topic.name]

      // Shuffle and select random questions
      const shuffled = [...topicQuestions].sort(() => Math.random() - 0.5)
      const selected = shuffled.slice(0, questionsForTopic)

      selected.forEach((q) => {
        selectedQuestions.push({
          ...q,
          userAnswer: null,
          timeTaken: 0,
        })
      })
    })

    // Shuffle all questions
    selectedQuestions.sort(() => Math.random() - 0.5)

    setTestQuestions(selectedQuestions)
    setTotalTime(0)
    setTestState('taking-test')
  }

  const handleTestComplete = (
    answeredQuestions: TestQuestion[],
    totalTimeSpent: number
  ) => {
    setTestQuestions(answeredQuestions)
    setTotalTime(totalTimeSpent)
    setTestState('results')
  }

  if (testState === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (testState === 'ready') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-8 bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="text-center space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  MCQ Test
                </h1>
                <p className="text-slate-300 text-lg">
                  Test your knowledge with our comprehensive quiz
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="bg-slate-700/50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    100
                  </div>
                  <p className="text-slate-300">Total Questions</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-6">
                  <Clock className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-slate-300">No Time Limit</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-blue-900/30 border border-blue-600 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <p className="font-semibold text-blue-300 mb-1">
                      About This Test
                    </p>
                    <ul className="text-sm text-blue-200 space-y-1">
                      <li>• Questions are distributed based on topic weightage</li>
                      <li>• You can navigate between questions freely</li>
                      <li>• Detailed analytics shown after completion</li>
                      <li>• Track your performance by topic</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-white text-sm">
                    Topic Distribution
                  </h3>
                  <div className="space-y-2">
                    {data?.topics.map((topic) => (
                      <div
                        key={topic.name}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm text-slate-300">
                          {topic.name}
                        </span>
                        <Badge
                          className="bg-blue-600 text-white"
                          variant="secondary"
                        >
                          {topic.weightage}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                onClick={handleStartTest}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6"
              >
                Start Test
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  if (testState === 'taking-test') {
    return (
      <TestInterface
        questions={testQuestions}
        onComplete={handleTestComplete}
        onBack={onBack}
      />
    )
  }

  if (testState === 'results') {
    return (
      <TestResults
        questions={testQuestions}
        totalTime={totalTime}
        onBack={() => {
          setTestState('ready')
          setTestQuestions([])
          setTotalTime(0)
        }}
        onHome={onBack}
      />
    )
  }

  return null
}
