import { ParsedLyrics, QuizQuestion } from '@/types/lyrics'

const commonWords = ['the', 'and', 'a', 'an', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by']
const fillerWords = ['oh', 'ah', 'yeah', 'hey', 'well', 'so', 'like', 'just', 'now', 'then']

export function generateQuestions(lyrics: ParsedLyrics, difficulty: 'easy' | 'medium' | 'hard', count: number = 10): QuizQuestion[] {
  const questions: QuizQuestion[] = []
  const usedLines = new Set<string>()
  
  // Filter out very short lines and repeated lines
  const validLines = lyrics.allLines.filter(line => {
    const words = line.split(' ').filter(word => word.length > 0)
    return words.length >= 3 && !usedLines.has(line.toLowerCase())
  })
  
  let attempts = 0
  while (questions.length < count && attempts < count * 3 && validLines.length > 0) {
    attempts++
    
    const randomLine = validLines[Math.floor(Math.random() * validLines.length)]
    if (usedLines.has(randomLine.toLowerCase())) continue
    
    // Mix different question types
    const rand = Math.random()
    let questionType: 'fill-blank' | 'line-order' | 'word-choice'
    
    if (rand < 0.5) {
      questionType = 'fill-blank'
    } else if (rand < 0.8) {
      questionType = 'line-order'
    } else {
      questionType = 'word-choice'
    }
    
    let question: QuizQuestion | null = null
    if (questionType === 'fill-blank') {
      question = generateFillInBlankQuestion(randomLine, difficulty, questions.length.toString())
    } else if (questionType === 'line-order') {
      question = generateLineOrderQuestion(randomLine, difficulty, questions.length.toString())
    } else {
      question = generateWordChoiceQuestion(randomLine, difficulty, questions.length.toString())
    }
    
    if (question) {
      questions.push(question)
      usedLines.add(randomLine.toLowerCase())
    }
  }
  
  return questions
}

function generateFillInBlankQuestion(line: string, difficulty: 'easy' | 'medium' | 'hard', id: string): QuizQuestion | null {
  const words = line.split(' ').filter(word => word.length > 0)
  if (words.length < 3) return null
  
  let targetWords: string[] = []
  
  switch (difficulty) {
    case 'easy':
      targetWords = words.filter(word => {
        const clean = word.toLowerCase().replace(/[^\w]/g, '')
        return commonWords.includes(clean) || fillerWords.includes(clean)
      })
      break
      
    case 'medium':
      targetWords = words.filter(word => {
        const clean = word.toLowerCase().replace(/[^\w]/g, '')
        return !commonWords.includes(clean) && !fillerWords.includes(clean) && clean.length >= 3
      })
      break
      
    case 'hard':
      // Target rhyming words (last word) or important content words
      const contentWords = words.filter(word => {
        const clean = word.toLowerCase().replace(/[^\w]/g, '')
        return !commonWords.includes(clean) && clean.length >= 4
      })
      targetWords = contentWords.length > 0 ? [contentWords[contentWords.length - 1]] : words.slice(-1)
      break
  }
  
  if (targetWords.length === 0) {
    // Fallback: pick a random non-common word
    targetWords = words.filter(word => {
      const clean = word.toLowerCase().replace(/[^\w]/g, '')
      return !commonWords.includes(clean) && clean.length > 2
    })
  }
  
  if (targetWords.length === 0) return null
  
  const targetWord = targetWords[Math.floor(Math.random() * targetWords.length)]
  const targetIndex = words.indexOf(targetWord)
  
  // Create the question with blank
  const questionWords = [...words]
  questionWords[targetIndex] = '_____'
  const questionText = questionWords.join(' ')
  
  // Generate wrong answers
  const correctAnswer = targetWord.replace(/[^\w\s]/g, '').toLowerCase()
  const wrongAnswers = generateWrongAnswers(correctAnswer, difficulty)
  
  // Mix correct answer with wrong answers
  const allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5)
  
  return {
    id,
    type: 'fill-blank',
    question: questionText,
    options: allOptions,
    correctAnswer,
    originalLine: line
  }
}

function generateWrongAnswers(correctWord: string, _difficulty: 'easy' | 'medium' | 'hard'): string[] {
  const wrongAnswers: string[] = []
  
  // Norwegian wedding-themed wrong words that might fit
  const commonWrongWords = [
    'bryllup', 'brud', 'brudgom', 'kjærlighet', 'kyss', 'ring', 'vielse', 'hjerte', 'ekteskap', 'brudevals',
    'skål', 'fest', 'øl', 'vin', 'brennevin', 'glass', 'dans', 'musikk', 'latter', 'toast',
    'gjeng', 'venner', 'vertskap', 'familie', 'lag', 'selskap', 'tradisjon', 'minner', 'klem', 'samhold',
    'melodi', 'refreng', 'strofe', 'vers', 'mikrofon', 'scene', 'stadion', 'pub', 'stue', 'vise',
    'gifte', 'vakker', 'skjenkep', 'drømmedame', 'kverulerer', 'preiker', 'kokk', 'kåken', 'stadda',
    'reker', 'feire', 'brudepar', 'kline', 'morgenbladet', 'kviss', 'pusing', 'nussing', 'kliss',
    'hansa', 'pils', 'kvelden', 'synger', 'skipperstuen', 'drikk', 'bruden', 'koke', 'dåkkar'
  ]
  
  // Similar length words
  const similarLengthWords = commonWrongWords.filter(word => 
    Math.abs(word.length - correctWord.length) <= 2 && word !== correctWord.toLowerCase()
  )
  
  // Add some random words from the pool
  while (wrongAnswers.length < 3 && similarLengthWords.length > 0) {
    const randomWord = similarLengthWords[Math.floor(Math.random() * similarLengthWords.length)]
    if (!wrongAnswers.includes(randomWord)) {
      wrongAnswers.push(randomWord)
    }
    similarLengthWords.splice(similarLengthWords.indexOf(randomWord), 1)
  }
  
  // Fill remaining slots with common words if needed
  const fallbackWords = ['spørsmål', 'svar', 'poeng', 'premie', 'dommer', 'oppgave', 'konkurranse', 'kategori', 'feil']
  while (wrongAnswers.length < 3) {
    const word = fallbackWords[Math.floor(Math.random() * fallbackWords.length)]
    if (!wrongAnswers.includes(word) && word !== correctWord.toLowerCase()) {
      wrongAnswers.push(word)
    }
  }
  
  return wrongAnswers.slice(0, 3)
}

function generateLineOrderQuestion(line: string, difficulty: 'easy' | 'medium' | 'hard', id: string): QuizQuestion | null {
  const words = line.split(' ').filter(word => word.length > 0)
  if (words.length < 4) return null
  
  // Create chunks based on difficulty
  let chunks: string[] = []
  
  switch (difficulty) {
    case 'easy':
      // Split into larger chunks (2-3 words each)
      for (let i = 0; i < words.length; i += 2) {
        const chunk = words.slice(i, i + 2).join(' ')
        chunks.push(chunk)
      }
      break
      
    case 'medium':
      // Split into medium chunks (1-2 words each)
      for (let i = 0; i < words.length; i += Math.random() < 0.5 ? 1 : 2) {
        const chunkSize = i + 1 < words.length && Math.random() < 0.3 ? 2 : 1
        const chunk = words.slice(i, i + chunkSize).join(' ')
        chunks.push(chunk)
      }
      break
      
    case 'hard':
      // Each word is its own chunk
      chunks = words
      break
  }
  
  if (chunks.length < 3) return null
  
  const correctOrder = [...chunks]
  const shuffledChunks = [...chunks].sort(() => Math.random() - 0.5)
  
  // Make sure it's actually shuffled
  if (shuffledChunks.join(' ') === correctOrder.join(' ')) {
    // Swap first two elements if identical
    [shuffledChunks[0], shuffledChunks[1]] = [shuffledChunks[1], shuffledChunks[0]]
  }
  
  return {
    id,
    type: 'line-order',
    question: 'Arrange these parts in the correct order:',
    options: shuffledChunks,
    correctAnswer: 0, // Not used for line-order
    correctOrder,
    originalLine: line
  }
}

function generateWordChoiceQuestion(line: string, difficulty: 'easy' | 'medium' | 'hard', id: string): QuizQuestion | null {
  const words = line.split(' ').filter(word => word.length > 0)
  if (words.length < 3) return null
  
  // Pick a random word to ask about
  let targetWords = words.filter(word => {
    const clean = word.toLowerCase().replace(/[^\w]/g, '')
    return clean.length >= 3 && !commonWords.includes(clean)
  })
  
  if (targetWords.length === 0) {
    targetWords = words.filter(word => word.length >= 3)
  }
  
  if (targetWords.length === 0) return null
  
  const targetWord = targetWords[Math.floor(Math.random() * targetWords.length)]
  const cleanTarget = targetWord.replace(/[^\w]/g, '').toLowerCase()
  
  // Create question asking which word appears in the line
  const questionText = `Which word appears in this line: "${line}"?`
  
  // Generate wrong answers that are similar but don't appear in the line
  const wrongAnswers = generateSimilarWords(cleanTarget, line)
  
  // Mix options
  const allOptions = [cleanTarget, ...wrongAnswers].sort(() => Math.random() - 0.5)
  
  return {
    id,
    type: 'word-choice',
    question: questionText,
    options: allOptions,
    correctAnswer: cleanTarget,
    originalLine: line
  }
}

function generateSimilarWords(targetWord: string, originalLine: string): string[] {
  const similarWords = [
    'bryllup', 'brud', 'brudgom', 'kjærlighet', 'kyss', 'ring', 'vielse', 'hjerte', 'ekteskap', 'brudevals',
    'skål', 'fest', 'øl', 'vin', 'brennevin', 'glass', 'dans', 'musikk', 'latter', 'toast',
    'gjeng', 'venner', 'vertskap', 'familie', 'lag', 'selskap', 'tradisjon', 'minner', 'klem', 'samhold',
    'melodi', 'refreng', 'strofe', 'vers', 'mikrofon', 'scene', 'stadion', 'pub', 'stue', 'vise',
    'gifte', 'vakker', 'skjenkep', 'drømmedame', 'kverulerer', 'preiker', 'kokk', 'kåken', 'stadda',
    'reker', 'feire', 'brudepar', 'kline', 'morgenbladet', 'kviss', 'pusing', 'nussing', 'kliss',
    'hansa', 'pils', 'kvelden', 'synger', 'skipperstuen', 'drikk', 'bruden', 'koke', 'dåkkar'
  ]
  
  // Filter out words that actually appear in the line
  const lineWords = originalLine.toLowerCase().split(' ').map(w => w.replace(/[^\w]/g, ''))
  const validWrongWords = similarWords.filter(word => 
    !lineWords.includes(word) && word !== targetWord.toLowerCase()
  )
  
  // Pick 3 random wrong words
  const wrongAnswers = []
  while (wrongAnswers.length < 3 && validWrongWords.length > 0) {
    const randomIndex = Math.floor(Math.random() * validWrongWords.length)
    wrongAnswers.push(validWrongWords.splice(randomIndex, 1)[0])
  }
  
  // Fill with backup words if needed
  const backupWords = ['spørsmål', 'svar', 'poeng', 'premie', 'dommer', 'oppgave', 'konkurranse', 'kategori', 'feil']
  while (wrongAnswers.length < 3) {
    const word = backupWords[Math.floor(Math.random() * backupWords.length)]
    if (!wrongAnswers.includes(word) && !lineWords.includes(word)) {
      wrongAnswers.push(word)
    }
  }
  
  return wrongAnswers.slice(0, 3)
}