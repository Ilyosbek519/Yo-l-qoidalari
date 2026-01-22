'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getQuestionsByDifficulty, type TestQuestion } from '@/lib/test-data'

type Difficulty = 'easy' | 'normal' | 'hard'

export default function TestPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([])
  const [showResults, setShowResults] = useState(false)
  const [questions, setQuestions] = useState<TestQuestion[]>([])

  const startTest = (difficulty: Difficulty) => {
    const difficultyQuestions = getQuestionsByDifficulty(difficulty)
    setQuestions(difficultyQuestions)
    setSelectedDifficulty(difficulty)
    setCurrentQuestionIndex(0)
    setScore(0)
    setSelectedAnswers(new Array(difficultyQuestions.length).fill(null))
    setShowResults(false)
  }

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestionIndex] = answerIndex
    setSelectedAnswers(newAnswers)

    if (answerIndex === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const restartTest = () => {
    setSelectedDifficulty(null)
    setCurrentQuestionIndex(0)
    setScore(0)
    setSelectedAnswers([])
    setShowResults(false)
    setQuestions([])
  }

  if (!selectedDifficulty) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2 text-center text-balance">Yo'l Qoidalari Testi</h1>
        <p className="text-muted-foreground mb-8 text-center">
          O'z bilimingizni tekshirib ko'ring va yo'l qoidalarini o'rganing
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">Oson</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">30 ta savol</p>
              <Button onClick={() => startTest('easy')} className="w-full">
                Boshlash
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-primary/50">
            <CardHeader>
              <CardTitle className="text-2xl">O'rta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">35 ta savol</p>
              <Button onClick={() => startTest('normal')} className="w-full">
                Boshlash
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">Qiyin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">40 ta savol</p>
              <Button onClick={() => startTest('hard')} className="w-full">
                Boshlash
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100)
    const isPassed = percentage >= 70

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-3xl mb-4">
              {isPassed ? '✅ Tabriklaymiz!' : '❌ Qayta harakat qiling'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <p className="text-5xl font-bold text-primary">{percentage}%</p>
              <p className="text-muted-foreground">
                {score} ta to'g'ri, {questions.length - score} ta noto'g'ri
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Qiyinlik: {selectedDifficulty === 'easy' ? 'Oson' : selectedDifficulty === 'normal' ? 'O\'rta' : 'Qiyin'}</p>
              <p className="text-sm text-muted-foreground">Jami savollar: {questions.length} ta</p>
            </div>

            {isPassed && (
              <div className="bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded p-4">
                <p className="text-green-900 dark:text-green-100 font-medium">Siz testni muvaffaqiyatli tugatdingiz!</p>
              </div>
            )}

            {!isPassed && (
              <div className="bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded p-4">
                <p className="text-red-900 dark:text-red-100 font-medium">70% yoki undan ko'p to'g'ri javob berishingiz kerak</p>
              </div>
            )}

            <Button onClick={restartTest} className="w-full" size="lg">
              Qayta boshlash
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const isAnswered = selectedAnswers[currentQuestionIndex] !== null

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium">
            Savol {currentQuestionIndex + 1} / {questions.length}
          </p>
          <p className="text-sm font-medium">
            {selectedAnswers.filter((a) => a !== null).length} ta javob berildi
          </p>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-balance">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                variant={selectedAnswers[currentQuestionIndex] === index ? 'default' : 'outline'}
                className="w-full justify-start text-left h-auto py-3 px-4"
              >
                <span className="mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </Button>
            ))}
          </div>

          <div className="flex gap-4 justify-between pt-6">
            <Button
              onClick={handlePrevious}
              variant="outline"
              disabled={currentQuestionIndex === 0}
            >
              Orqaga
            </Button>

            <Button
              onClick={handleNext}
              disabled={!isAnswered}
            >
              {currentQuestionIndex === questions.length - 1 ? 'Tugatish' : 'Keyingisi'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 text-center">
        <Button
          onClick={restartTest}
          variant="ghost"
          className="text-muted-foreground"
        >
          Testni bekor qilish
        </Button>
      </div>
    </div>
  )
}
