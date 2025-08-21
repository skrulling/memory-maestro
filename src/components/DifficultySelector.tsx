'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Zap, Target, Trophy } from 'lucide-react'

interface DifficultySelectorProps {
  onSelect: (difficulty: 'easy' | 'medium' | 'hard') => void
  songTitle: string
}

export default function DifficultySelector({ onSelect, songTitle }: DifficultySelectorProps) {
  const difficulties = [
    {
      level: 'easy' as const,
      title: 'Easy',
      description: 'Missing common words like "the", "and", "is"',
      icon: <Zap className="h-6 w-6 text-green-600" />,
      color: 'bg-green-50 hover:bg-green-100 border-green-200',
      textColor: 'text-green-800'
    },
    {
      level: 'medium' as const,
      title: 'Medium',
      description: 'Missing important content words',
      icon: <Target className="h-6 w-6 text-blue-600" />,
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
      textColor: 'text-blue-800'
    },
    {
      level: 'hard' as const,
      title: 'Hard',
      description: 'Missing key phrases and rhyming words',
      icon: <Trophy className="h-6 w-6 text-purple-600" />,
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
      textColor: 'text-purple-800'
    }
  ]

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Choose Difficulty</CardTitle>
          <p className="text-gray-600">&quot;{songTitle}&quot;</p>
        </CardHeader>
        
        <CardContent className="space-y-3">
          {difficulties.map((diff) => (
            <Button
              key={diff.level}
              variant="outline"
              className={`w-full p-6 h-auto justify-start ${diff.color}`}
              onClick={() => onSelect(diff.level)}
            >
              <div className="flex items-center space-x-4 w-full">
                <div className="flex-shrink-0">
                  {diff.icon}
                </div>
                <div className="text-left flex-grow">
                  <div className={`font-semibold text-lg ${diff.textColor}`}>
                    {diff.title}
                  </div>
                  <div className="text-sm text-gray-600">
                    {diff.description}
                  </div>
                </div>
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}