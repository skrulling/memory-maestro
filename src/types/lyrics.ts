export interface LyricsSection {
  type: 'verse' | 'chorus' | 'bridge' | 'intro' | 'outro' | 'other'
  content: string[]
  label?: string
}

export interface ParsedLyrics {
  title: string
  sections: LyricsSection[]
  allLines: string[]
}

export interface QuizQuestion {
  id: string
  type: 'fill-blank' | 'line-order' | 'word-choice'
  question: string
  options: string[]
  correctAnswer: string | number
  originalLine?: string
  section?: string
  correctOrder?: string[]
}

export interface GameState {
  currentQuestion: number
  score: number
  totalQuestions: number
  answered: boolean[]
  timeStarted: number
}