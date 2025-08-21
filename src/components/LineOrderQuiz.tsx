'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, XCircle, GripVertical } from 'lucide-react'

interface LineOrderQuizProps {
  question: string
  chunks: string[]
  correctOrder: string[]
  onAnswer: (isCorrect: boolean) => void
  showResult: boolean
  isCorrect: boolean
}

export default function LineOrderQuiz({
  question,
  chunks,
  correctOrder,
  onAnswer,
  showResult,
  isCorrect
}: LineOrderQuizProps) {
  const [currentOrder, setCurrentOrder] = useState<string[]>(chunks)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handleChunkClick = (index: number) => {
    if (showResult) return
    
    if (selectedIndex === null) {
      setSelectedIndex(index)
    } else if (selectedIndex === index) {
      setSelectedIndex(null)
    } else {
      // Swap the chunks
      const newOrder = [...currentOrder]
      const temp = newOrder[selectedIndex]
      newOrder[selectedIndex] = newOrder[index]
      newOrder[index] = temp
      
      setCurrentOrder(newOrder)
      setSelectedIndex(null)
    }
  }

  const handleSubmit = () => {
    const isOrderCorrect = currentOrder.join(' ') === correctOrder.join(' ')
    onAnswer(isOrderCorrect)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-medium mb-4">{question}</h3>
        <p className="text-sm text-gray-600 mb-4">Click two chunks to swap their positions</p>
      </div>

      <div className="space-y-3">
        {currentOrder.map((chunk, index) => {
          let buttonClass = "p-4 h-auto text-left justify-between border-2 transition-all"
          
          if (showResult) {
            const correctChunk = correctOrder[index]
            if (chunk === correctChunk) {
              buttonClass += " bg-green-100 border-green-300 text-green-800"
            } else {
              buttonClass += " bg-red-100 border-red-300 text-red-800"
            }
          } else if (selectedIndex === index) {
            buttonClass += " bg-blue-100 border-blue-400 text-blue-800 shadow-md"
          } else {
            buttonClass += " hover:bg-gray-50 border-gray-200"
          }
          
          return (
            <Button
              key={`${chunk}-${index}`}
              variant="outline"
              className={buttonClass}
              onClick={() => handleChunkClick(index)}
              disabled={showResult}
            >
              <div className="flex items-center space-x-3 w-full">
                <span className="text-sm text-gray-400">{index + 1}.</span>
                <span className="text-lg font-mono flex-grow">{chunk}</span>
                {!showResult && (
                  <GripVertical className="h-4 w-4 text-gray-400" />
                )}
                {showResult && chunk === correctOrder[index] && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
                {showResult && chunk !== correctOrder[index] && (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
              </div>
            </Button>
          )
        })}
      </div>

      {showResult && (
        <div className="text-center space-y-4">
          <div className="text-center">
            <div className={`text-lg font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </div>
            {!isCorrect && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Correct order:</p>
                <p className="text-lg font-mono">{correctOrder.join(' ')}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {!showResult && (
        <div className="text-center">
          <Button onClick={handleSubmit} size="lg">
            Submit Answer
          </Button>
        </div>
      )}
    </div>
  )
}