'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Trophy, Clock, Target, RotateCcw, Upload } from 'lucide-react'

interface ResultsProps {
  score: number
  totalQuestions: number
  totalTime: number
  songTitle: string
  onPlayAgain: () => void
  onNewSong: () => void
}

export default function Results({ 
  score, 
  totalQuestions, 
  totalTime, 
  songTitle, 
  onPlayAgain, 
  onNewSong 
}: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100)
  const timeInSeconds = Math.round(totalTime / 1000)
  const minutes = Math.floor(timeInSeconds / 60)
  const seconds = timeInSeconds % 60
  
  const getPerformanceMessage = () => {
    if (percentage >= 90) return "🎉 Excellent! You know these lyrics well!"
    if (percentage >= 75) return "👍 Great job! Almost perfect!"
    if (percentage >= 60) return "✨ Good work! Keep practicing!"
    if (percentage >= 40) return "📚 Not bad! Try again to improve!"
    return "🎵 Keep listening and you'll get better!"
  }

  const getPerformanceColor = () => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 75) return "text-blue-600" 
    if (percentage >= 60) return "text-yellow-600"
    return "text-orange-600"
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full w-fit">
            <Trophy className="h-8 w-8 text-yellow-600" />
          </div>
          <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
          <p className="text-gray-600">&quot;{songTitle}&quot;</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="space-y-2">
              <div className="text-4xl font-bold">{score}/{totalQuestions}</div>
              <Progress value={percentage} className="w-full h-3" />
              <div className="text-xl font-semibold">{percentage}%</div>
            </div>
            
            <p className={`text-lg font-medium ${getPerformanceColor()}`}>
              {getPerformanceMessage()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Clock className="h-6 w-6 mx-auto mb-2 text-gray-600" />
              <div className="text-sm text-gray-600">Time</div>
              <div className="font-semibold">
                {minutes}:{seconds.toString().padStart(2, '0')}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-gray-600" />
              <div className="text-sm text-gray-600">Accuracy</div>
              <div className="font-semibold">{percentage}%</div>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <Button 
              onClick={onPlayAgain} 
              className="w-full" 
              size="lg"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Play Again
            </Button>
            
            <Button 
              onClick={onNewSong} 
              variant="outline" 
              className="w-full" 
              size="lg"
            >
              <Upload className="h-4 w-4 mr-2" />
              Try New Song
            </Button>
          </div>

          {percentage < 100 && (
            <div className="text-center text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
              💡 <strong>Tip:</strong> Try playing again to improve your score, or listen to the song a few more times!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}