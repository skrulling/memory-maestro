# Memory Maestro 🎵

A Next.js-based interactive quiz game that tests your knowledge of song lyrics. Upload your favorite songs and challenge yourself with different difficulty levels!

## Features

- **File Upload**: Upload text files containing song lyrics
- **Smart Lyrics Parsing**: Automatically extracts song titles and structures lyrics into sections
- **Multiple Difficulty Levels**: 
  - **Easy**: Fill-in-the-blank with common words
  - **Medium**: More challenging vocabulary and line ordering
  - **Hard**: Complex word choices and single-word line ordering
- **Multiple Question Types**:
  - Fill-in-the-blank questions
  - Line ordering challenges  
  - Word choice questions
- **Scoring & Timing**: Track your performance with scores and completion times
- **Responsive Design**: Built with Tailwind CSS and Radix UI components

## Tech Stack

- **Framework**: Next.js 15.5.0 with React 19
- **Styling**: Tailwind CSS 4.0
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Build Tool**: Turbopack for fast development

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd memory-maestro
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## How to Play

1. **Upload**: Upload a text file containing song lyrics
2. **Select Difficulty**: Choose from Easy, Medium, or Hard difficulty levels
3. **Play Quiz**: Answer various types of questions about the lyrics
4. **View Results**: See your score, completion time, and play again or try a new song

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main game component
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── DifficultySelector.tsx
│   ├── FileUpload.tsx
│   ├── LineOrderQuiz.tsx
│   ├── Quiz.tsx
│   ├── Results.tsx
│   └── ui/               # Reusable UI components
├── lib/
│   └── utils.ts          # Utility functions
├── types/
│   └── lyrics.ts         # TypeScript interfaces
└── utils/
    ├── lyricsParser.ts   # Lyrics parsing logic
    └── questionGenerator.ts # Quiz question generation
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` to check code style
5. Submit a pull request

## License

This project is private and not licensed for public use.