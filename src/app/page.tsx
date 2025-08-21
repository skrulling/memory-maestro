'use client'

import { useState } from 'react'
import FileUpload from '@/components/FileUpload'
import DifficultySelector from '@/components/DifficultySelector'
import Quiz from '@/components/Quiz'
import Results from '@/components/Results'
import { parseLyrics } from '@/utils/lyricsParser'
import { generateQuestions } from '@/utils/questionGenerator'
import { ParsedLyrics, QuizQuestion } from '@/types/lyrics'

type GameScreen = 'upload' | 'difficulty' | 'quiz' | 'results'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('upload')
  const [lyrics, setLyrics] = useState<ParsedLyrics | null>(null)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [finalScore, setFinalScore] = useState(0)
  const [totalTime, setTotalTime] = useState(0)

  const handleFileUpload = (content: string, _filename: string) => {
    const parsedLyrics = parseLyrics(content)
    setLyrics(parsedLyrics)
    
    if (parsedLyrics.allLines.length > 0) {
      setCurrentScreen('difficulty')
    } else {
      alert('Could not generate questions from this file. Please make sure it contains song lyrics.')
    }
  }

  const handleDifficultySelect = (difficulty: 'easy' | 'medium' | 'hard') => {
    if (lyrics) {
      const newQuestions = generateQuestions(lyrics, difficulty, 10)
      setQuestions(newQuestions)
      
      if (newQuestions.length > 0) {
        setCurrentScreen('quiz')
      } else {
        alert('Could not generate questions from this file. Please try a different difficulty.')
      }
    }
  }

  const handleQuizComplete = (score: number, time: number) => {
    setFinalScore(score)
    setTotalTime(time)
    setCurrentScreen('results')
  }

  const handlePlayAgain = () => {
    if (lyrics) {
      setCurrentScreen('difficulty')
    }
  }

  const handleNewSong = () => {
    setCurrentScreen('upload')
    setLyrics(null)
    setQuestions([])
    setFinalScore(0)
    setTotalTime(0)
  }

  const handleRestart = () => {
    setCurrentScreen('upload')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentScreen === 'upload' && (
        <FileUpload onFileUpload={handleFileUpload} />
      )}
      
      {currentScreen === 'difficulty' && lyrics && (
        <DifficultySelector 
          onSelect={handleDifficultySelect}
          songTitle={lyrics.title}
        />
      )}
      
      {currentScreen === 'quiz' && questions.length > 0 && (
        <Quiz 
          questions={questions}
          onComplete={handleQuizComplete}
          onRestart={handleRestart}
        />
      )}
      
      {currentScreen === 'results' && lyrics && (
        <Results
          score={finalScore}
          totalQuestions={questions.length}
          totalTime={totalTime}
          songTitle={lyrics.title}
          onPlayAgain={handlePlayAgain}
          onNewSong={handleNewSong}
        />
      )}
    </div>
  )
}