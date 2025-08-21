'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { QuizQuestion, GameState } from '@/types/lyrics'
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react'
import LineOrderQuiz from './LineOrderQuiz'

interface QuizProps {
  questions: QuizQuestion[]
  onComplete: (score: number, totalTime: number) => void
  onRestart: () => void
}

export default function Quiz({ questions, onComplete, onRestart }: QuizProps) {
  const [gameState, setGameState] = useState<GameState>({
    currentQuestion: 0,
    score: 0,
    totalQuestions: questions.length,
    answered: new Array(questions.length).fill(false),
    timeStarted: Date.now()
  })
  
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const currentQuestion = questions[gameState.currentQuestion]
  const progress = ((gameState.currentQuestion + 1) / gameState.totalQuestions) * 100

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return
    
    setSelectedAnswer(answer)
    const correct = answer === currentQuestion.correctAnswer
    setIsCorrect(correct)
    setShowResult(true)
    
    if (correct) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 1,
        answered: prev.answered.map((ans, idx) => 
          idx === prev.currentQuestion ? true : ans
        )
      }))
    }
  }

  const handleLineOrderAnswer = (correct: boolean) => {
    setIsCorrect(correct)
    setShowResult(true)
    
    if (correct) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 1,
        answered: prev.answered.map((ans, idx) => 
          idx === prev.currentQuestion ? true : ans
        )
      }))
    }
  }

  const handleNext = () => {
    if (gameState.currentQuestion + 1 >= gameState.totalQuestions) {
      // Quiz complete
      const totalTime = Date.now() - gameState.timeStarted
      onComplete(gameState.score + (isCorrect ? 1 : 0), totalTime)
    } else {
      // Next question
      setGameState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1
      }))
      setSelectedAnswer(null)
      setShowResult(false)
      setIsCorrect(false)
    }
  }

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">No questions available</h2>
            <Button onClick={onRestart}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Start Over
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <CardTitle>Question {gameState.currentQuestion + 1} of {gameState.totalQuestions}</CardTitle>
            <div className="text-sm text-gray-600">
              Score: {gameState.score}/{gameState.totalQuestions}
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        
        <CardContent className="p-6">
          {currentQuestion.type === 'fill-blank' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-2">Fill in the blank:</h3>
                <p className="text-xl font-mono bg-gray-50 p-4 rounded-lg">
                  {currentQuestion.question}
                </p>
                {currentQuestion.originalLine && showResult && (
                  <p className="text-sm text-gray-600 mt-2">
                    Original: &quot;{currentQuestion.originalLine}&quot;
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, index) => {
                  let buttonVariant: "default" | "outline" | "destructive" | "secondary" = "outline"
                  let buttonClass = ""
                  
                  if (showResult) {
                    if (option === currentQuestion.correctAnswer) {
                      buttonVariant = "default"
                      buttonClass = "bg-green-600 hover:bg-green-700 text-white"
                    } else if (option === selectedAnswer && !isCorrect) {
                      buttonVariant = "destructive"
                    } else {
                      buttonVariant = "outline"
                      buttonClass = "opacity-50"
                    }
                  }
                  
                  return (
                    <Button
                      key={index}
                      variant={buttonVariant}
                      className={`p-4 h-auto text-left justify-start ${buttonClass}`}
                      onClick={() => handleAnswerSelect(option)}
                      disabled={showResult}
                    >
                      <div className="flex items-center space-x-3 w-full">
                        <span className="text-lg font-mono">{option}</span>
                        {showResult && option === currentQuestion.correctAnswer && (
                          <CheckCircle className="h-5 w-5 text-green-600 ml-auto" />
                        )}
                        {showResult && option === selectedAnswer && !isCorrect && (
                          <XCircle className="h-5 w-5 text-red-600 ml-auto" />
                        )}
                      </div>
                    </Button>
                  )
                })}
              </div>

              {showResult && (
                <div className="text-center space-y-4">
                  <div className={`text-lg font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </div>
                  
                  <Button onClick={handleNext} size="lg">
                    {gameState.currentQuestion + 1 >= gameState.totalQuestions ? 'Finish Quiz' : 'Next Question'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {currentQuestion.type === 'line-order' && currentQuestion.correctOrder && (
            <div className="space-y-6">
              <LineOrderQuiz
                question={currentQuestion.question}
                chunks={currentQuestion.options}
                correctOrder={currentQuestion.correctOrder}
                onAnswer={handleLineOrderAnswer}
                showResult={showResult}
                isCorrect={isCorrect}
              />
              
              {currentQuestion.originalLine && showResult && (
                <div className="text-center">
                  <p className="text-sm text-gray-600 mt-2">
                    Original: &quot;{currentQuestion.originalLine}&quot;
                  </p>
                </div>
              )}

              {showResult && (
                <div className="text-center">
                  <Button onClick={handleNext} size="lg">
                    {gameState.currentQuestion + 1 >= gameState.totalQuestions ? 'Finish Quiz' : 'Next Question'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {currentQuestion.type === 'word-choice' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-4">{currentQuestion.question}</h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, index) => {
                  let buttonVariant: "default" | "outline" | "destructive" | "secondary" = "outline"
                  let buttonClass = ""
                  
                  if (showResult) {
                    if (option === currentQuestion.correctAnswer) {
                      buttonVariant = "default"
                      buttonClass = "bg-green-600 hover:bg-green-700 text-white"
                    } else if (option === selectedAnswer && !isCorrect) {
                      buttonVariant = "destructive"
                    } else {
                      buttonVariant = "outline"
                      buttonClass = "opacity-50"
                    }
                  }
                  
                  return (
                    <Button
                      key={index}
                      variant={buttonVariant}
                      className={`p-4 h-auto text-left justify-start ${buttonClass}`}
                      onClick={() => handleAnswerSelect(option)}
                      disabled={showResult}
                    >
                      <div className="flex items-center space-x-3 w-full">
                        <span className="text-lg font-mono">{option}</span>
                        {showResult && option === currentQuestion.correctAnswer && (
                          <CheckCircle className="h-5 w-5 text-green-600 ml-auto" />
                        )}
                        {showResult && option === selectedAnswer && !isCorrect && (
                          <XCircle className="h-5 w-5 text-red-600 ml-auto" />
                        )}
                      </div>
                    </Button>
                  )
                })}
              </div>

              {showResult && (
                <div className="text-center space-y-4">
                  <div className={`text-lg font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </div>
                  
                  <Button onClick={handleNext} size="lg">
                    {gameState.currentQuestion + 1 >= gameState.totalQuestions ? 'Finish Quiz' : 'Next Question'}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}